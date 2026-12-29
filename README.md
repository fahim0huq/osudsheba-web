<img src="docs/hero-osudsheba-web.webp" width="100%" alt="OsudSheba Web, with two app screens">

# OsudSheba Web

Website and subscription portal for [OsudSheba](https://github.com/fahim0huq/osudsheba-), a medicine-reminder app for older adults in Bangladesh.

<!-- Add the live link here once the site loads. -->

## What it does

- Presents the app: features, FAQ, privacy policy and terms
- Lets a user subscribe with their phone number and a one-time code
- Serves the newest Android build after checking the subscription

## Tech

Next.js (App Router), React 19, TypeScript, Tailwind CSS 4

## How it works

The browser only talks to the API routes in `app/api/subscription/`. They call the OsudSheba back end (Node.js and Express), which handles billing. No billing or AI secrets are stored in this project.

| Route | Purpose |
|---|---|
| `request-otp` | Send a one-time code |
| `verify-otp` | Check the code and subscribe |
| `status` | Read the subscription status |
| `download` | Serve the newest APK |

## Run locally

```bash
cp .env.example .env.local   # set the back-end URL
npm install
npm run dev                  # http://localhost:3000
```

## Test

```bash
npm test
npm run lint
```
