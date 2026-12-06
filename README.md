# Eshnazaroff Studio — Premium MVP

Premium responsive single-page prototype with:
- Registration and login screens
- Dashboard and studio navigation
- Image prompt, video storyboard, content script, marketing brief modules
- Local project saving per demo account

## Run
Open `index.html` in a modern browser.

## Important security / production notes
This is a front-end prototype. Demo accounts and project data are stored in browser `localStorage`; passwords are not securely hashed and this is NOT production authentication. Do not deploy this version with real user credentials. Before public launch, connect a backend authentication provider (e.g. Supabase Auth or Firebase Auth), a database with per-user access rules, server-side API routes, rate limits, and payment/subscription provider. Keep AI API keys on the server, never in browser code.

AI image/video generation and LLM content generation are currently UI/demo workflows; connect provider APIs in a secure backend to enable real generation.
