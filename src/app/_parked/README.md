# Parked pages

Parked 2026-12-30 (Taha, campaign-master `clients/bleedai/strategy/sprint-2027-01/DECISIONS.md` S3 and S11). Nothing was deleted.
Next.js does not serve a folder that starts with an underscore, so these pages are kept, still type-checked, and not built.

| Folder | Old address | Where the address goes now (vercel.json) | Kind |
|---|---|---|---|
| `services/page.tsx` | `/services/` | `/pricing/` | temporary (307) |
| `services/[slug]/page.tsx` | `/services/<service>/`, 20 of them, and the older `/slots/<service>/` | the main page, at the matching section where there is one: `SERVICE_HOME` (`src/lib/slots.ts`) | temporary (307) |
| `pass-system/` | `/pass-system/` | `/outbound/` | temporary (307) |
| `industries/[slug]/` | `/industries/<industry>/` | `/outbound/` | temporary (307) |
| `trial/` | `/trial/` | `/free-build/`, with `?outcome=` carried along | temporary (307) |

## Bring one page back

1. Move its folder from `src/app/_parked/` to `src/app/` with `git mv`. For ONE service, move `services/[slug]` and keep only that id in `generateStaticParams`.
2. Take its address out of the redirect in `vercel.json`, and out of `SERVICE_HOME` in `src/lib/slots.ts` (then `slotHref` needs its own address back).
3. Add it to `src/app/sitemap.ts` and, if a reader needs it, to `public/llms.txt`.
4. Read its words first: they were written before the plan from $2,500, and the shared template still shows old plan names and "Join the outbound list".
5. Run `NEXT_DIST=.next-check npx next build` and `node scripts/check-site.cjs`.

The best line of every service page is kept in campaign-master, `clients/bleedai/strategy/sprint-2027-01/pages/service-descriptions.md`.
