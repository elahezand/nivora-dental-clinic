# Nivora Dental Clinic

A demo clinic website with a service directory, sample dentist profiles, gallery and interactive visit planner.

## Run locally

Start the Next.js client from the repository root:

```sh
cd client
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` for a production build and `npm run typecheck` to check TypeScript.

Start local MongoDB on port 27017, then run the Express server in a second terminal from the repository root with Node.js 22.12 or later:

```sh
cd server
npm ci
docker compose up -d --wait redis
npm run dev
```

The server connects to `mongodb://127.0.0.1:27017/nivora` and `redis://127.0.0.1:6379` before listening on `127.0.0.1:5000`. To override these defaults, copy `server/.env.example` to `server/.env` and edit the values. Skip Docker Compose if Redis is already running locally. Run `npm test` from `server` with both databases available.

Set `ACCESS_TOKEN_SECRET` and `RATE_LIMIT_SECRET` in `server/.env` to separate random secrets of at least 32 bytes each. All instances sharing Redis must use the same rate limit secret. Mount phone limits after phone validation and user limits after authentication.

## Emma

The clinic scene and portrait use AVIF with WebP fallbacks. Emma answers questions about services, dentists and hours.

The portrait is the default until production WebM clips are registered. See [the animation asset guide](client/public/animations/nurse/README.md) for filenames and playback behavior.

## Demo booking

The booking form and patient portal share one sample visit in sessionStorage. Closing the tab clears it. No reservation or message reaches a real clinic. The address, phone, email and hours on the contact page are fictional.
