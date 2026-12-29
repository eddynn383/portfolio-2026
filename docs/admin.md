# Admin

`/admin` manages Work, Education and Hobbies. An item shows on the site only while it is published.

Without the setup below, the site still works: it shows the content of `src/content/`, and `/admin` says what is missing.

## Setup in Vercel (once)

1. **Database.** In the project, open Storage, create a **Neon** Postgres database and connect it to Production and Preview. Turn on the database branch for each preview, so a preview never changes the real content. This adds `DATABASE_URL`.
2. **Pictures.** In Storage, create a **Blob** store with **public** access and connect it to the project.
3. **Sign in.** In GitHub, open Settings, Developer settings, OAuth Apps, and create an app:
   - Homepage URL: `https://ben-studio.ro`
   - Authorization callback URL: `https://ben-studio.ro/admin/auth/callback`

   In Vercel, add its `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` as environment variables for Production. An OAuth app has a single callback address, so trying the admin on a preview needs a second app, with the address of the branch preview and its two values set for Preview.
4. Deploy again, then open `/admin`.

The first visit creates the table and fills it with the content from `src/content/`. From then on the database is the source, and changes to those files no longer reach the site.

## Good to know

- Only the GitHub account in `src/lib/auth.ts` can sign in. Everyone else is refused.
- A new `GITHUB_CLIENT_SECRET` signs out every open session.
- The live components and typefaces of the design system pages stay in the code, in `src/components/case-study/design-extras.tsx`, matched by the address of the project.
- Text in [brackets] in Outcome is a note and never shows on the page.

## On your computer

Put the same variables in `.env.local`, which git ignores. Any Postgres works for `DATABASE_URL`.
