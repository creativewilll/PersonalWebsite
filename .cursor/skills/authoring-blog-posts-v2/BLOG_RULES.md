# Blog rules (non-voice)

Voice: read ~/.cursor/voice/WILLIAM_VOICE.md + ~/.cursor/voice/platforms/blog-aeo.md first (rule copy-voice-sot.mdc). Don't add voice rules here.

Format, length, FAQ shape, links, frontmatter keys, and the founder receipts block live in `~/.cursor/voice/platforms/blog-aeo.md`. Approved numbers live in the voice doc's Claims and receipts section. This file keeps the pipeline rules that are not voice.

## Headings (2026-12-09)

The old "every H2 opens with a bold 1–2 sentence answer" rule is retired. The lock is the 2026-12-09 section in [SKILL.md](./SKILL.md).

- 7–9 body H2s. Natural editorial headings open with an unbolded paragraph.
- Only 2–3 H2s are literal reader questions, and only those open with a **bold 1–2 sentence answer**.
- Body H3s are never questions and never open bold.
- FAQ is 8–10 `### ...?` H3s. Each opens with a **bold 1-sentence answer**, then 2–3 sourced sentences.

The 3–5 cluster questions are still an arc: definition, why it matters, method, proof. Minimum is definition plus method. Most of that arc is editorial H2s, not question H2s.

## Closing CTA

williamspurlock.com posts close on the **newsletter signup only**, for now (decided 2026-10-29).

Keep `serviceTrack` in frontmatter: `"ai-visibility"` | `"ai-automation"` | `"web-design"` | `"both"`. Default new posts to `ai-visibility`. The loader accepts any string.

Parked closers, not used on williamspurlock.com posts right now: an AI-visibility-ready site, a custom agent build, a discovery call. They can return later as a second closer. Do not close these posts on a call.

Spurlock Studios posts close on the studio booking path.

One closer per post, written for that post. No Calendly link. No "DM me".

Automation articles are paused until William asks. Do not write an n8n how-to on a normal morning. `publish-scheduled-posts.mjs` refuses `serviceTrack: ai-automation` unless he explicitly allows it.

## Code blocks

Do not post raw manual coding tutorials (JSX, TS, Python syntax walkthroughs) unless William verifies them first. Code blocks are for n8n configs, MCP config or schemas, or workflow JSON. Otherwise use a prompt template or a high-level architecture description.

Mermaid diagrams for a multi-component system. Screenshots for UI examples.

Put a dated source link in the sentence for every third-party statistic. William's own numbers come from the approved receipts and need no link.

## Practice lock (2026-10-06)

Do not invent a receipt, a client, or a tool he does not run. The approved numbers are in the voice doc's Claims and receipts section.

- Seat: **Grok Build (Cursor)** + **Grok Bot** duo. He does not use Claude Code. Do not recommend Claude Code, and do not tell a buyer to pay Anthropic as their stack unless they already have a real, beefy AI budget.
- **IP & Secret Sauce Protection (2026-12-17 HARD RULE):** Never give away 100% of William's proprietary end-to-end Agentic OS blueprint, full 5-layer stack wiring, internal Airtable table schemas, or complete internal operating playbook in a blog post. Share focused, high-value breakdowns (such as how the **Grok Build [Cursor] + Grok Bot duo** works in practice, mental models, and why the approach wins) without handing away the full proprietary secret sauce that clients pay `Spurlock Studios LLC` to architect.
- Agent OS: **Grok Bot** paired with **Grok Build (Cursor)** is the core duo. Starter platform when relevant: **Abacus DeepAgent**. Harnesses when a post is specifically about one: **PI** or **Agent Zero**, sometimes **Hermes**.
- Offer right now: AI visibility first, then AI agent teams and those starter platforms.
- Ops desk is Airtable. Not ClickUp. Not a `.claude/skills/` path. Not "two posts a month." Not "30 SEO articles." Not Solana. Not Antigravity as a current tool.
- Title string in structured fields: `AI Systems Architect & Fractional AI CTO`. In sentences: "AI Systems Architect and Fractional AI CTO." "AI Visibility Engineer" is LinkedIn Featured only.
- Subagent default when this skill dispatches one: `grok-4.7-xhigh-fast`.
- A music-site page can describe a Stitch → Cursor build he has done. It cannot claim a sellout, a sync deal booked, or an Agent Zero Monday maintenance job.
