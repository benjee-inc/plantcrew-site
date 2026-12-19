# PlantCrew

Cut-to-size engineering plastics for CNC machine shops and hardware teams in the GTA and Southern Ontario.

## Brand and contact

Edit `src/config/brand.ts` to change the company name, email, or phone. Every page reads from that file.

## Quote form endpoint

Set `NEXT_PUBLIC_QUOTE_ENDPOINT` at build time. The form POSTs JSON to that URL. If the variable is empty, the form falls back to `mailto:` using the email in `src/config/brand.ts`.

Railway must pass this as a Docker build argument if you want live form posts.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run lint
npm run typecheck
npm run build
```

The static export lands in `out/`. The Dockerfile builds that export and serves it with nginx, including a `/audit/` redirect to `/quote/`.
