import { AdminNav } from "@/components/admin/admin-nav"

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminNav />
      <main className="px-5 pb-32 md:px-10">{children}</main>
    </>
  )
}
