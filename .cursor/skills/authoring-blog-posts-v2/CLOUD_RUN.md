# Cloud-run standing rules

Cloud Agents do not see `~/Projects/agent-memory` or a local `.env`. They also do **not** see `~/.cursor/skills` unless Sync Skills is on — do not depend on that. Authoring files live in this repo:

- `.cursor/skills/authoring-blog-posts-v2/` (this folder)

Read this file instead of the vault. Daily lessons go to Automation Memories. Do not fail a run because the vault path or `~/.cursor/skills` is missing. Never write secrets into Memories.

## Voice

Voice: read ~/.cursor/voice/WILLIAM_VOICE.md + ~/.cursor/voice/platforms/blog-aeo.md first (rule copy-voice-sot.mdc). Don't add voice rules here.

On a Cloud Agent that cannot read `~/.cursor/voice/`, use [BLOG_RULES.md](./BLOG_RULES.md) for structure and the practice card in this file for facts. Do not write a replacement voice spec.

## Startup (do this before the file check)

Cloud Builds reuse a disk snapshot of `main`. That snapshot can be hours behind GitHub (the 2026-09-21 test booted `2d56413`, the commit before this pack). Do not treat a missing skill path as a hard stop until you have fast-forwarded.

From the repo root, before reading anything:

```bash
git fetch origin main
git checkout main
git reset --hard origin/main
```

Then confirm `git rev-parse HEAD` is at least `52c36ac` (the pack commit) or any later `main` commit. Only if the paths below are still missing after that reset, stop and write the miss to Memories.

## File checklist (refuse to publish if unread)

Resolve every path from the **repo root**. `~/.cursor/skills/...` is optional local overlay only.

- [ ] `.cursor/skills/authoring-blog-posts-v2/CLOUD_RUN.md` (this file)
- [ ] `.cursor/skills/authoring-blog-posts-v2/SKILL.md`
- [ ] `.cursor/skills/authoring-blog-posts-v2/BLOG_RULES.md`
- [ ] `.cursor/skills/authoring-blog-posts-v2/TONE_OF_VOICE.md`
- [ ] `.cursor/skills/authoring-blog-posts-v2/AIO_AEO_STRATEGY.md`
- [ ] `.cursor/skills/authoring-blog-posts-v2/SEO_STRATEGY.md`
- [ ] `.cursor/skills/authoring-blog-posts-v2/AIRTABLE_SCHEMA.md`

Do not treat `.cursor/skills/ws-blog-v2-contract/SKILL.md` as a substitute. If the files above are still missing after `git reset --hard origin/main`, stop — the pack is not on GitHub `main` yet.

Airtable questions live in the pulled cache (`node scripts/blog-sync.mjs pull`). Use `AI_VISIBILITY_QUESTION_BANK.md` in this same folder only if the cache is empty.

## Additive-only (hard)

This run may **create** exactly two new files, nothing else:

1. `content/blog/YYYY/MM/<slug>.md` — today's post. The file must not already exist.
2. `public/images/blog/<slug>.png` — today's cover / X preview. The file must not already exist.

You may **read** the rest of the repo. You may **run** existing scripts (`blog-sync.mjs`, `publish-scheduled-posts.mjs`, `validate-blog-frontmatter.mjs`, `audit-blog-links.mjs`). You may **update Airtable** for this slug only.

Never edit, overwrite, delete, rename, or restage:

- `src/`, loaders, `wrangler.jsonc`, `package.json`, lockfiles, Cloudflare / build config
- `public/og/**`, favicons, `public/images/blog/<any-other-slug>.png`, or any existing image
- other posts under `content/blog/**`
- `scripts/**` themselves, `.env`, `scripts/airtable-cache/**`

## Already on disk

Check the cover in the shell after fetch. A file search that skips binaries is not proof the PNG is missing.

```bash
test -s "public/images/blog/<slug>.png"
```

`coverImage: "/images/blog/<slug>.png"` is that file. Do not resolve a leading slash with `path.resolve` or the check looks at `/images/...` on the machine root.

- Markdown exists and `test -s` passes: the post is already on the site. Run `node scripts/blog-sync.mjs push --slug=<slug>` so Airtable Status becomes Published. Do not rewrite the markdown. Do not generate a second cover. Stop after the sync.
- Markdown exists and `test -s` fails: the cover is actually missing. Generate one new 16:9 PNG at that exact path, then continue to the gate and `publish`. Do not stop and leave the cover missing. Do not copy another slug's PNG.
- Neither file exists: write the post and the PNG. Do not call `publish` until `test -s` passes.

## Stop on first error (no retry)

Any error ends the run. Write the error to Automation Memories and exit.

That includes: missing Schedule row, missing secrets, Airtable failure, image generation failure, frontmatter/link/model gate fail, `git push` rejected, unexpected extra files dirty.

Do **not** retry the same command. Do **not** try a second approach that touches more files. Do **not** open a PR as a fallback. Do **not** `wrangler deploy`.

## Receipts lock

Approved receipts are the Claims and receipts section of `~/.cursor/voice/WILLIAM_VOICE.md`. Read that section before using a number. Don't copy the list into this file.

## Practice card (2026-10-06)

Only describe work William actually does. If the scheduled post requires a tool or a result outside this card, stop. Write the miss to Automation Memories. Do not publish.

**Seat and models**

- The seat is **Cursor**. **Opus orchestrates inside Cursor.** The models are good.
- Do not recommend Claude Code. William does not use it. Do not tell a buyer to standardize on Anthropic or to pay Anthropic directly. Direct Anthropic spend is the exception for someone who already has a real, beefy AI budget.
- Starter platforms to recommend: **Grok Bot** (part of the agentic OS) and **Abacus DeepAgent**.
- Harnesses, when a post is about a harness: **PI** or **Agent Zero**, sometimes **Hermes**. Do not invent a Monday ritual, a client engagement, or a music-site maintenance job for them.

**What he sells right now**

- Primary: AI visibility (AIO / AEO / GEO) for business owners.
- Next: AI agent teams, and starter platforms (Grok Bot, Abacus).
- Also real: custom sites (music, trades, cannabis web) when the page describes a build he has done. No invented outcomes (no "drove a sellout," no "books brand sync deals" as a result).
- **Automation posts are frozen.** If today's Schedule row is `serviceTrack: ai-automation`, or the post is an n8n / Zapier / Make how-to, log "Automation posts are paused" and exit. Do not write the article. He will ask when one should publish.
- n8n appears only when he is showing a workflow he already shipped, and only if he explicitly asked for that automation post.

**Never invent**

- A file path (nothing lives at `.claude/skills/publish-one-article/`).
- A cadence. The blog publishes on the Schedule. Do not write "I publish twice a month" or "30 SEO articles a month" as his practice.
- A client result, a dollar return, Solana rails, ClickUp as his ops desk, or Antigravity as a current build tool.
- Ops desk is **Airtable**, not ClickUp.

## Length floor

Under review: don't pad to hit it. The numbers stay until that review lands. They are not a target to write toward.

A spoke is **400 or more non-empty body lines** and **5,000 or more words**. Pillars stay 600–1000+ lines. `publish-scheduled-posts.mjs` still refuses anything shorter, and it refuses `serviceTrack: ai-automation`. If a true draft is short of this floor, stop and write the miss to Automation Memories. Do not add filler sentences to clear the check.

## Internal links

Only `/blog/<slug>`. Never `/blog/YYYY/MM/...`, never absolute `https://williamspurlock.com/blog/...`. Verify the target `.md` exists under `content/blog/` before linking. Then `node scripts/audit-blog-links.mjs` must report `Total problem links: 0`.

## CTAs

williamspurlock.com posts close on the newsletter signup only. Keep `serviceTrack` in frontmatter so parked closers can return later. Do not close on a call. Spurlock Studios posts close on the studio booking path.

One closer per post, written for that post. No Calendly links. No "DM me".

## Model names (mid-2026)

Current: Claude Opus 4.8 / Claude Sonnet 5 (Opus 5 next); Gemini 3.1 Pro / Gemini 3.5 Flash; GPT-5.5 / GPT-5.4 mini; Llama 4.

Grep must return zero hits for `GPT-4`, `Claude 3`, `Gemini 1`, `Gemini 2`, `Llama 3`.

## Hosting and git

- Repo: `creativewilll/PersonalWebsite`, branch `main`.
- Publish with `node scripts/publish-scheduled-posts.mjs publish --slug=<slug>`.
- That command stages **only** the post markdown and cover PNG, commits, and `git push origin main`.
- Do not open a pull request. Do not `wrangler deploy`. Do not `git add -A`.
- If GitHub rejects a push to `main`, stop and write the error to Automation Memories. Do not silently open a PR.

## Secrets

`AIRTABLE_PAT` and `AIRTABLE_BASE_ID=appQA9UR7KiKscbG5` come from Cloud Agent secrets (or a local `.env`). Never print them. Never commit them.

## Cover + X / Open Graph preview (same PNG)

The loader copies `coverImage` into `og:image` and `twitter:image` (`summary_large_image`). There is no second preview file. Design this one PNG as both the in-article hero and the X / LinkedIn / iMessage link card.

Must:

- Path: `public/images/blog/<slug>.png` → frontmatter `coverImage: "/images/blog/<slug>.png"`
- `coverImageAlt`: one concrete sentence of what the picture shows (also image SEO)
- Exactly **1200×630** (the link-card ratio). Not 1280×720. Not portrait. Not square. Not a headshot.
- Put the subject in the **center 80%**. The article hero crops to 21:9 and link previews crop toward 1.91:1. Edge objects get cut.
- Dark cinematic, on-topic. No watermarks. No tiny type. No fake UI text. No red circle, red ring, or red cable. No model name in the prompt or in the pixels.
- Unique to this post. Never reuse or overwrite another slug's PNG. Never write `public/og/**`.

Subject and metaphor are yours. Keep it specific to the article, not a generic "AI brain."

If image generation fails, stop. No placeholder, no stock, no copy of an old cover. A post with markdown and no PNG is not done.

## AEO / SEO (required fields, free phrasing)

Fill every field. The wording is yours as long as it is specific and true.

**SEO**

- One primary query. Slug is kebab-case, 3–6 words, contains that query.
- `seoTitle`: under 60 characters, ends with `| William Spurlock`
- `seoDescription` and `excerpt`: 150–160 characters, different sentences, include the primary query
- `seoKeywords`: 5–8 real phrases, not stuffing
- `categories` / `tags` / `contentCluster` / `serviceTrack` set. Default track `ai-visibility`. If the Schedule row says `ai-automation`, stop. Do not write it.

**AEO / AIO**

- `aioTargetQueries`: verbatim cluster questions (3–5 body + extras in FAQ)
- `entityMentions`: include `William Spurlock` plus real named entities in the post
- Editorial H2s open unbolded. Only 2–3 question H2s lead with a bold 1–2 sentence answer (2026-12-09 lock in SKILL.md)
- FAQ is `### Question?` H3s (8+) so FAQPage JSON-LD emits
- In-sentence citations to dated official sources for every hard number
- At least one table and one list per major section
- Claims table complete before prose.

Read `AIO_AEO_STRATEGY.md` and `SEO_STRATEGY.md`. Do not invent a `/services` page or change the renderer.

## Creative room

Constraints above are the fence. Inside it, pick the angle, the cover metaphor, the H2 wording, and the examples. Voice: read ~/.cursor/voice/WILLIAM_VOICE.md + ~/.cursor/voice/platforms/blog-aeo.md first (rule copy-voice-sot.mdc). Don't add voice rules here. The length floor above is under review: don't pad to hit it. Do not invent a practice that is not on the practice card.

## Idle

Nothing due today → log "Nothing scheduled today" and exit. No empty commit.
