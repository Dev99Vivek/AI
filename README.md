# Gemini Chat Assistant

A React + Vite chatbot interface that sends prompts to Google's Gemini API. The UI includes a conversation view, recent-prompt sidebar and an optional browser speech-recognition hook.

## Tech stack

- React 18
- Vite 5
- Google Gemini Developer API
- Vercel serverless function for server-side API requests

## Run locally

Install dependencies:

```bash
npm install
```

Use the Vercel development server so the `/api/generate` function is available alongside the Vite frontend:

```bash
npx vercel dev
```

## Environment variables

Configure these in the Vercel project settings or local Vercel environment. Do not put them in frontend source files.

```env
GEMINI_API_KEY=your_server_side_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

The default model can be overridden with `GEMINI_MODEL`. The API key is read only by `api/generate.js` on the server and is not sent from the browser.

## Security action required

An earlier version of this public repository contained a Gemini API key in client-side source code. The key has been removed from the current source and requests now go through a server-side function, but the old value may remain in Git history and in existing clones or caches. **Revoke that exposed key in Google AI Studio / Google Cloud and create a replacement before using this project.** Removing a secret from the latest commit does not invalidate it or erase Git history.

## Current safeguards

- API requests are proxied through `/api/generate`.
- The server validates prompt type and length.
- The API key is read from a server environment variable.
- Chat responses render as text rather than injected HTML.
- The UI handles provider/network failures without leaving the loading state active.
- Voice recognition is checked for browser support before use.

## Remaining production work

- Add durable rate limiting and abuse controls to the public API route.
- Add automated tests for the serverless handler and chat UI.
- Confirm the configured model is enabled for the Gemini project and monitor quota usage.

## Verify before release

```bash
npm run build
npm run lint
```

Then test the deployed `/api/generate` endpoint with a valid server-side key. Browser speech recognition varies by browser and device. This repository has not been build-tested as part of the documentation update.