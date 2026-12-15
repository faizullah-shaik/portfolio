# Ask my résumé: chat Worker

A Cloudflare Worker that answers questions about Faiz with Claude, using only the published
`/llms.txt` (generated from `src/lib/data.ts`). The site shows the chat button only when it is built
with `NEXT_PUBLIC_CHAT_URL` pointing at this Worker.

## Guardrails

- Browser origin allow-list (`ALLOWED_ORIGINS` in `wrangler.jsonc`).
- 8 questions per minute per IP (Workers Rate Limiting binding).
- Last 8 turns only, 500 characters per question, capped output.
- System prompt: answer only from the résumé, say "I don't know" otherwise, no personal details.
- Set a monthly spend limit on the API key's workspace in the Claude Console as the hard cost cap.

## Deploy (once, from your Mac)

```bash
cd chat
npm install
npx wrangler login                        # same Cloudflare account as the portfolio
npx wrangler secret put ANTHROPIC_API_KEY # paste a key from https://platform.claude.com (Console → API keys)
npm run deploy                            # prints https://faiz-resume-chat.<your-subdomain>.workers.dev
```

Then switch the assistant on for the site: in the `faizullah-shaik.github.io` repo, add a repository
**variable** (Settings → Secrets and variables → Actions → Variables) named `CHAT_URL` with that Worker URL.
The Pages workflow passes it to the build as `NEXT_PUBLIC_CHAT_URL`. Run the workflow (or wait for the
daily run) and the "Ask my résumé" button appears, the Lab card turns Live, and the terminal's `ask` works.

## Local test

```bash
echo 'ANTHROPIC_API_KEY=sk-ant-...' > .dev.vars
npm run dev
curl -s localhost:8787 -H 'Origin: http://localhost:3000' -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"What does Faiz do at CIBC?"}]}'
```
