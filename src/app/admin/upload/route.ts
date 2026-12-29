import { put } from "@vercel/blob"
import { isSignedIn } from "@/lib/auth"
import { hasImageStore } from "@/lib/images"

/** Vercel cuts requests at 4.5 MB; the admin shrinks pictures well below that first */
const MAX = 4_400_000

const types = {
  "image/jpeg": { ext: "jpg", test: (b: Uint8Array) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/png": { ext: "png", test: (b: Uint8Array) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  "image/webp": {
    ext: "webp",
    test: (b: Uint8Array) => String.fromCharCode(...b.slice(0, 4), ...b.slice(8, 12)) === "RIFFWEBP",
  },
} as const

const no = (status: number, problem: string) => Response.json({ problem }, { status })

export async function POST(request: Request) {
  if (!(await isSignedIn())) return no(401, "signed-out")
  // Only from the admin itself
  if (request.headers.get("sec-fetch-site") !== "same-origin") return no(403, "refused")
  if (!hasImageStore) return no(503, "no-store")
  const type = types[request.headers.get("content-type") as keyof typeof types]
  if (!type) return no(415, "type")
  if (Number(request.headers.get("content-length")) > MAX) return no(413, "size")
  const bytes = new Uint8Array(await request.arrayBuffer())
  if (bytes.length > MAX) return no(413, "size")
  if (!type.test(bytes)) return no(415, "type")
  try {
    const { url } = await put(`content/${crypto.randomUUID()}.${type.ext}`, Buffer.from(bytes), {
      access: "public",
      contentType: request.headers.get("content-type")!,
      addRandomSuffix: true,
    })
    return Response.json({ url })
  } catch (e) {
    console.error("Upload failed", e)
    return no(502, "store")
  }
}
