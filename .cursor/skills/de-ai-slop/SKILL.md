---
name: de-ai-slop
description: "RETIRED (2026-12-16): Do NOT run deslop.py or rival-model cleanse on williamspurlock.com blog posts. Use the natural-flow pass + node scripts/validate-blog-frontmatter.mjs + node scripts/audit-blog-links.mjs instead."
---

# RETIRED (2026-12-16)

Do NOT run `deslop.py` or a rival-model cleanse (`claude-sonnet-5-5-*` / `gpt-*`) on `williamspurlock.com` blog posts.

For `williamspurlock.com` blog posts, the only gates after the natural-flow pass are:

1. `node scripts/validate-blog-frontmatter.mjs` (`npm run validate-blog`) — 0 errors (enforces frontmatter schema and banned words).
2. `node scripts/audit-blog-links.mjs` — `Total problem links: 0`.
3. Grep for stale model names (`GPT-4`, `Claude 3`, `Gemini 1`, `Gemini 2`, `Llama 3`) — 0 hits.
