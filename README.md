# Nivora Dental Clinic

The first frontend phase includes the clinic entrance, Emma’s interactive guide, and a treatment overview.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` for a production build and `npm run typecheck` to check TypeScript.

## Emma

The clinic scene and transparent portrait are separate WebP assets under `public/images`. The finite set of responses lives in `components/nurse/directions.ts`. The header and hero share the active action through `stores/visit.ts`.

The portrait is the default until production WebM clips are registered. See [the animation asset guide](public/animations/nurse/README.md) for filenames and playback behavior.

The booking flow, patient portal, doctors directory, contact details, and remaining homepage sections are future phases. Emma’s responses indicate when a destination is pending.
