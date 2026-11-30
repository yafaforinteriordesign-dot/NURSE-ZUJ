# RideShield AI – AI-enabled Web App

## What's included
- Bilingual English/Arabic educational web app.
- Seat belt and child passenger safety learning sections.
- Interactive pre-trip checklist and scored quiz.
- AI assistant powered by Gemini through a Netlify Function.
- API key is read only on the server from `GEMINI_API_KEY`; it is not embedded in browser code.

## Project structure
- `public/index.html`: website files published to visitors.
- `netlify/functions/assistant.mjs`: private server-side AI function.
- `netlify.toml`: Netlify deployment configuration.

## Deploy on Netlify using GitHub
1. Create a Gemini API key at https://aistudio.google.com/app/apikey
2. Keep the key private. Never paste it into `index.html`, GitHub, or a chat message.
3. Upload the complete project contents to a GitHub repository, keeping the `public` and `netlify` folders and `netlify.toml` at the repository root.
4. In Netlify, choose Add new project > Import an existing project, connect GitHub, and select this repository.
5. Keep the build command empty and publish directory as `public` (the `netlify.toml` file already sets this).
6. Deploy the site.
7. In the Netlify project, open Project configuration > Environment variables and add:
   - Key: `GEMINI_API_KEY`
   - Value: your Gemini API key
8. Trigger a new deploy after saving the variable.
9. Open the deployed website and test the AI Assistant page.

## Free-tier note
Gemini API free access, model availability, quotas, rate limits, and terms can change. Check current pricing and limits:
https://ai.google.dev/gemini-api/docs/pricing

## Important
- The AI assistant is educational and limited to vehicle occupant protection and injury prevention.
- It is not a medical emergency service, a vehicle inspection service, or a substitute for local traffic laws or manufacturer instructions.
- For public use, add rate limiting/abuse protection and review privacy requirements before launch.
- This project is an educational prototype; verify all teaching content against current authoritative sources and local requirements before academic/public release.
