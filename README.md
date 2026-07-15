# NG Visuals — Relax-inspired redesign

## What works locally / on GitHub Pages
- Full responsive design
- English / French switch
- Dark / light mode
- Portfolio with real image photography
- Review carousel with arrows and profile photos
- FAQ section (“Everything you might be wondering”)
- Quote form UI
- AI assistant UI with an offline knowledge-based fallback
- Phone, WhatsApp and email links

Open `index.html` directly.

## Live automated confirmation emails
GitHub Pages cannot execute server code. Deploy this folder to Vercel to activate `api/contact.js`.

Set environment variables:
- `SMTP_USER`: Gmail address used to send email
- `SMTP_PASS`: Google App Password for that Gmail account

The form then:
1. Emails the full request to `alexandar.ngoranov@gmail.com`
2. Automatically emails a confirmation to the visitor

## Full AI advisor
The site includes a local fallback assistant. To enable the full conversational AI endpoint on Vercel, set:
- `OPENAI_API_KEY`
- `OPENAI_MODEL` (a model enabled for your account)

The assistant sends the current visible website content with every request. This means its knowledge automatically reflects text changes made to the page. It also sends recent conversation history for contextual replies.

## Important
Never place Gmail or AI API secrets inside `script.js`, HTML, GitHub Pages, or any public repository. Store them only as Vercel environment variables.
