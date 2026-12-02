# samservicesbelize.com

Website for **Sam's Services, Repairs & Installs**, Placencia Village, Belize.
Next.js (App Router), deployed on Vercel.

## Run locally
```bash
npm install
npm run dev
```

## Where things live
- `lib/site.ts`: all business facts (phones, WhatsApp, email, hours, services, photo captions). Edit here first.
- `XX` on the site marks a fact still to be confirmed. Search the code for `<Pending` to find each one; the text inside says what is missing.
- `public/images/`: job photos (real photos only, no stock).

## Environment variables (Vercel > Project > Settings > Environment Variables)
| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Optional. Serves images from Cloudinary (upload `public/images/*` into folder `sams-services/`). |
| `DATABASE_URL` | Optional. Neon Postgres URL; quote requests are saved to `quote_requests`. |

## Static preview
`npm run preview:export` writes a JS-free static copy to `preview-dist/` for sharing drafts.
