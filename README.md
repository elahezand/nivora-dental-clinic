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

Start local MongoDB on port 27017, then run the NestJS server in a second terminal from the repository root with Node.js 22.12 or later:

```sh
cd server
npm ci
npm run dev
```

Before starting the API, set `REDIS_URL=redis://127.0.0.1:6380` in `server/.env` and use **Start All** in Laragon with Redis configured on port 6380. To start Laragon's Redis independently, run `.\start-redis.ps1` from `server` in PowerShell. For Docker instead, run `docker compose up -d --wait redis` and set the Redis port to 6379 in `REDIS_URL`. Run `npm test` with both databases available.

Set `ACCESS_TOKEN_SECRET`, `OTP_SECRET` and `RATE_LIMIT_SECRET` in `server/.env` to three distinct random secrets of at least 32 bytes each. Use the same values across instances. Keep the file out of Git.

The API uses NestJS with its Express adapter. Run `npm run typecheck` and `npm run build` inside `server`, then `npm start` to run the compiled API.

- `server/src/main.ts` starts the API. `bootstrap.ts` configures HTTP and `app.module.ts` registers modules.
- `src/modules/auth` contains the phone and session endpoints, OTP and SMS services, DTOs and session schema. `src/modules/users` owns user data.
- `src/common` contains guards, decorators, validation pipes, interceptors and exception handling. Put authentication first for per-user limits with `@UseGuards(AuthGuard, new RateLimitGuard(...))`.
- `src/database/database.module.ts` opens and closes MongoDB and Redis connections.

### Phone authentication

Configure `SMS_USER`, `SMS_PASS`, `SMS_PATTERN` and the approved sender `SMS_FROM` for IPPanel. The pattern must accept `verification-code`. Without credentials, delivery returns 503. Set the optional `ADMIN_PHONE` before first registration to grant that number the admin role. Changing it does not change existing accounts. Supply phone numbers in international format or as Iranian mobile numbers starting with `09`.

| POST route | Input | Result |
| --- | --- | --- |
| `/api/auth/send-code` | `phone` | Sends a six-digit code valid for two minutes and up to five incorrect attempts |
| `/api/auth/verify-code` | `phone`, `code` | Signs up or signs in and sets HTTP-only access and refresh cookies |
| `/api/auth/refresh` | Refresh cookie | Rotates both tokens on the same session |
| `/api/auth/signout` | Refresh cookie | Revokes the device session and clears both cookies |

Access tokens expire after 15 minutes. Sessions expire 30 days after the latest login or refresh. Set `NODE_ENV=production` behind HTTPS for secure cookies. The integration tests use a temporary MongoDB database and local Redis and simulate SMS delivery.

## Emma

The clinic scene and portrait use AVIF with WebP fallbacks. Emma answers questions about services, dentists and hours.

The portrait is the default until production WebM clips are registered. See [the animation asset guide](client/public/animations/nurse/README.md) for filenames and playback behavior.

## Demo booking

The booking form and patient portal share one sample visit in sessionStorage. Closing the tab clears it. No reservation or message reaches a real clinic. The address, phone, email and hours on the contact page are fictional.
