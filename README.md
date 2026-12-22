# Nivora Dental Clinic

A demo clinic website with a service directory, sample dentist profiles, gallery and interactive visit planner.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` for a production build and `npm run typecheck` to check TypeScript.

## Emma

The clinic scene and portrait use AVIF with WebP fallbacks. Emma answers questions about services, dentists and hours.

The portrait is the default until production WebM clips are registered. See [the animation asset guide](public/animations/nurse/README.md) for filenames and playback behavior.

## Demo booking

The booking form and patient portal share one sample visit in sessionStorage. Closing the tab clears it. No reservation or message reaches a real clinic. The address, phone, email and hours on the contact page are fictional.
