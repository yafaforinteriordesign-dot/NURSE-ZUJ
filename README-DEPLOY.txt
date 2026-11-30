# RideShield AI – AI-enabled Web App

## What's included
- Bilingual English/Arabic educational web app.
- Seat belt and child passenger safety learning sections.
- Interactive pre-trip checklist and scored quiz.
- AI assistant powered by Gemini 3.1 Flash-Lite through a Netlify Function.
- API key is read only on the server from `GEMINI_API_KEY`; it is not embedded in browser code.

## Deploy on Netlify
1. Create a free Gemini API key at https://aistudio.google.com/app/apikey
2. Keep the key private. Never paste it into `index.html`, public code, or a chat message.
3. Upload/deploy the entire extracted project folder (not just `index.html`) to a Netlify site.
4. In Netlify: Site configuration / Environment variables, add:
   - Key: `GEMINI_API_KEY`
   - Value: your Gemini API key
   - Scope: Functions (or all scopes)
5. Trigger a new deploy after saving the variable.
6. Open the deployed website and test the AI Assistant page.

## Free-tier note
Gemini API has a free tier for selected models, subject to model availability, quotas, rate limits, and Google's terms. Free access is not unlimited and may change. Check current pricing/limits:
https://ai.google.dev/gemini-api/docs/pricing

## Important
- The AI assistant is educational and limited to vehicle occupant protection and injury prevention.
- It is not a medical emergency service, a vehicle inspection service, or a substitute for local traffic laws or manufacturer instructions.
- For public use, add rate limiting/abuse protection and review privacy requirements before launch.
- This project is an educational prototype; verify all teaching content against current authoritative sources and local requirements before academic/public release.
