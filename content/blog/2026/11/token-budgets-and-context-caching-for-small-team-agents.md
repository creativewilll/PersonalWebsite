---
title: "Token Budgets and Prompt Caching: Cutting Agent Run Costs Without Dumb Models"
slug: "token-budgets-and-context-caching-for-small-team-agents"
date: "2026-11-22"
lastModified: "2026-11-22"
author: "William Spurlock"
readingTime: 35
categories:
  - "AI Agents"
tags:
  - "token budgets"
  - "prompt caching"
  - "context caching"
  - "AI agent run costs"
  - "small team agents"
  - "cached input tokens"
  - "agent economics"
featured: false
draft: false
excerpt: "Token budgets and prompt caching cut agent run costs by capping each loop and reusing the same prefix, so a small team keeps a capable model on the job."
coverImage: "/images/blog/token-budgets-and-context-caching-for-small-team-agents.png"
coverImageAlt: "Dark cinematic desk with a stacked frosted-glass ledger and a brass token-budget gauge under a warm lamp."
seoTitle: "Token Budgets and Prompt Caching | William Spurlock"
seoDescription: "Prompt caching and token budgets lower agent bills by reusing a stable prefix and capping each run. Keep a capable model and check the vendor cache rates."
seoKeywords:
  - "token budgets for AI agents"
  - "prompt caching for small team agents"
  - "context caching AI agent costs"
  - "how prompt caching lowers agent bills"
  - "cached input tokens"
  - "AI agent token budget"
  - "small team agent run costs"
aioTargetQueries:
  - "How do prompt caching and token budgets lower monthly AI agent bills?"
  - "What is a token budget for a small-team AI agent?"
  - "How does prompt caching reuse a stable prefix across agent turns?"
  - "Where should token counts sit on an AI agent scorecard?"
  - "Should I switch to a cheaper model before I turn on prompt caching?"
  - "What breaks a prompt cache hit on an agent loop?"
  - "How do I set a token cap without making the agent dumber?"
  - "What published cache rates should a small team check before budgeting?"
contentCluster: "agent-economics"
pillarPost: false
parentPillar: "how-much-does-an-ai-agent-actually-cost-your-business-each-month"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Anthropic"
  - "OpenAI"
  - "Google Gemini"
  - "xAI"
  - "Claude Sonnet 5"
  - "GPT-6.2 Sol"
  - "Gemini 3.8 Flash"
  - "Grok 4.6"
serviceTrack: "ai-agents"
---
# Token Budgets and Prompt Caching: Cutting Agent Run Costs Without Dumb Models

Token budgets and prompt caching cut a small team's agent bill without dropping to a weaker model. You cap how many tokens one run may spend, and you stop paying full input price for the same prefix on every turn.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I run the studio as a solo operator, so the person who sets the cache and the cap is the person who answers when a loop runs hot. The receipts behind this work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients.

The full monthly ledger for one live agent lives on [how much an AI agent actually costs your business each month](/blog/how-much-does-an-ai-agent-actually-cost-your-business-each-month). This page owns the two controls that sit on the token line: a budget that stops a runaway loop, and a cache that reuses the standing prefix. I opened the vendor cache pages for this post. Re-open them the week you budget, because list rates move.

Most owners reach for a cheaper model the first time the usage tab looks ugly. That's the expensive reflex. A capable model on a stable prefix with a hard cap usually beats a weak model that retries, rambles, and still resends the same instructions at full price.

The rest of this page is the operating version of that claim. You'll see what sits in the prefix, how to cap one run, how the vendors price a cache hit, and where token counts belong on a scorecard. Keep the parent monthly ledger open if you still need seats, tools, and approval hours. This page stays on the tokens.

## The Same Prefix Gets Paid Twice on Every Agent Turn

An agent loop resends the standing instructions, the tool list, and the growing history on every step. If that prefix is billed as fresh input each time, the invoice climbs even when the new user message is one sentence.

That's the quiet cost of a weekday agent. The model isn't getting smarter on turn six. It's rereading the same rulebook, the same tool schemas, and the same earlier turns, then writing a short reply. Output is the line people notice. Replay of the prefix is the line that grows.

I see this on inbound-lead drafts, ticket labels, and inbox triage. The job stays the same. The standing prompt stays the same. The only new tokens are the lead, the ticket, or the latest email. Paying full input rate for the rulebook on every run is how a "cheap" agent gets expensive without anyone changing the model ID.

That's also why a monthly usage screenshot is a late signal. By the time the invoice lands, the prefix has already been paid as fresh input hundreds of times. Catch it on the second run of the day, when the usage fields still tell you whether the cache hit.

Tool calling makes the prefix longer, and that's useful. A tool is how the agent reads a CRM row or writes a draft instead of guessing. Each tool name, description, and schema sits in that standing prefix. Adding a tool you don't need makes every later turn heavier, and a cache miss on that heavier prefix costs more than the same miss on a tight list.

### Why tool calling belongs in the token conversation

Tool calling is the step that turns a chat reply into a business action. The model asks for a lookup, your system runs it, and the result comes back into the next turn. Without that loop, the agent is guessing from the prompt. With a sloppy loop, the agent is paying for the same schemas and the same empty lookup on every retry.

I keep the tool list short on purpose. Three tools the job actually needs beat nine tools that "might help." Each extra schema is standing prefix. Each extra call is another turn that resends that prefix. Caching helps the standing part. The budget still has to stop the extra calls.

A small team should be able to name every tool on the agent and say what record it reads or writes. If nobody can explain a tool, take it off. The prefix gets shorter, the cache gets easier to hit, and the wrong-answer path gets simpler.

### What actually sits in the standing prefix

The prefix is the part of the request that should stay identical from run to run. On a small-team agent, that's usually four blocks, in this order:

- Standing instructions and brand rules
- Tool names, descriptions, and schemas
- Any reference sheet the job always needs
- The conversation or run history up to the new turn

The new lead, the new ticket, and the latest tool result belong after that prefix. If you shuffle the tool list, rewrite the first instruction, or drop a timestamp at the top of the prompt, the vendor treats the prefix as new. The cache misses, and you pay the full input rate again.

Keep a copy of that prefix in a file the team can open. When a draft goes wrong, people start editing the standing prompt in the live agent. A saved copy lets you see what changed. If the first lines moved, you already know why the cache missed.

### Why a cheaper model is the wrong first fix

A weaker model can still resend the same 8,000-token rulebook on every step. You saved on the rate card and kept the waste. You also bought more retries, because the weaker model misses the job and the loop runs again.

Keep the model that actually finishes the work. Cut the tokens that don't change. Cap the tokens that can run away. That's the order I use on a small team.

A cheaper model also tends to write longer retries when it misses the job. You then pay a lower rate on more turns, and a person still has to rewrite the draft. The token line can look better for a week and the approval queue gets worse. I'd rather keep the capable model, cache the prefix, and cap the loop.

## A Token Budget Is a Cap on One Run

A token budget is a hard ceiling on one agent run: input, output, tool steps, and retries. When the run hits the ceiling, it stops and hands the work to a person instead of looping until the usage tab screams.

The budget is a safety rail. It keeps one stuck search, one empty CRM lookup, or one "try again" habit from eating the day's tokens. It also forces you to name the job tightly enough that a clean run finishes inside the cap.

I write the cap in tokens and in steps. Tokens catch a fat prompt. Steps catch a loop that keeps calling the same tool. Either one without the other leaves a hole.

| Cap | What it stops | What a miss looks like |
| --- | --- | --- |
| Max input tokens per run | A prompt that grew because history never got trimmed | Turn 12 still carries every earlier tool dump |
| Max output tokens per run | A model that writes a memo when you asked for a label | A 1,200-token reply on a one-line job |
| Max tool steps | A loop that keeps searching after the first empty result | Eight identical lookups with no new fact |
| Max retries | A framework that replays the whole transcript after one failure | The same 32,000-token prefix billed twice |

Those four caps belong on the agent before it goes live. A budget you invent after the invoice arrives is a postmortem.

Write the caps next to the job name, in the same place you keep the standing prompt. A person on the team should be able to open that sheet and see the ceiling without digging through code. If the cap lives only in a vendor default, nobody on a small team will notice when a framework ignores it.

I also write what happens when the cap trips. The run stops. The tokens get logged. The work lands in a queue a named person can see. A cap that silently retries is a cap that does not exist.

### Caps that keep the model capable

A tight cap on a capable model is different from swapping in a weaker model. The capable model still sees the full rulebook. It just can't wander. If a clean run needs 12,000 input tokens and the cap is 4,000, the cap is wrong. Raise the cap or shrink the standing prompt. Don't punish the model for a prefix you never trimmed.

I also keep a separate cap for retries. One retry after a real tool failure is normal. A third identical retry is a bug. The budget should kill the run and leave a note a person can read.

Put the retry cap in the host, and keep it lower than the tool-step cap. A run can use several different tools and still be healthy. A run that retries the same failure three times is stuck. Those are different ceilings, and mixing them into one number hides the stuck case.

### What the budget is not

The budget is the token line only. Seats, tool fees, logging, and the hours a person spends in the approval queue still belong on the parent ledger. If you want the payback test after the bill is honest, that's [when an AI agent pays for itself and when it quietly burns cash](/blog/when-an-ai-agent-pays-for-itself-and-when-it-quietly-burns-cash). This page stays on the tokens.

A small team can still keep the budget on one sheet. Job name. Model ID. Max input. Max output. Max tool steps. Max retries. Who reads the queue when a cap trips. That's enough for Monday. You can add more later. You cannot add a cap after a stuck run has already spent the afternoon.

## How Do Prompt Caching and Token Budgets Lower Monthly AI Agent Bills?

**They lower the bill by charging a reduced rate when the same prefix repeats, and by stopping a run before it can spend tokens the job never needed.** Caching cuts the cost of the standing rulebook. The budget cuts the cost of loops, retries, and fat replies. Together they let a small team keep a capable model on the weekday job.

The monthly invoice still depends on how many runs you fire. The parent ledger already owns that sheet. What I can show here is the published per-million-token math, because that's what the vendors actually print.

[OpenAI's prompt caching guide](https://developers.openai.com/api/docs/guides/prompt-caching) states the reuse case in plain numbers. At a 0.1× cache-read rate with 30-minute writes, writing a prefix once and fully reusing it once costs 1.35× its ordinary input cost, compared with 2× for processing it twice without caching. Across ten requests, one write and nine full reads cost 2.15× at that rate, compared with 10× without caching.

That's the whole trick. The first turn pays a write. Later turns that keep the same prefix pay the cheap read. A budget then stops the eleventh turn from happening when the job was already done on turn four.

Here's the same idea on one prefix, using published Claude Sonnet 5 rates. Take a 10,000-token standing prefix. Fresh input at $2 per million tokens is $0.02 for that prefix. A cache hit at $0.20 per million tokens is $0.002. A 5-minute cache write at $2.50 per million tokens is $0.025. Those are per-request figures from the vendor table. They are the unit prices you multiply later. They are the reason a stable prefix is worth protecting before anyone shops for a weaker model.

On GPT-6.2 Sol short context, the same 10,000-token prefix is $0.02 fresh at $2 per million, and $0.001 on a $0.10 cache hit. On Gemini 3.8 Flash through December 31, 2026, that prefix is $0.0075 fresh at $0.75, and $0.00075 on a $0.075 cache hit. On Grok 4.6 under 200k, it's $0.02 fresh and $0.005 cached. The capable model stays on the job. The prefix stops getting billed like new work.

### Where the savings actually show up

Caching helps when the prefix is long, stable, and reused inside the vendor's lifetime. A 200-token prompt that never repeats gets almost nothing. A 12,000-token rulebook that fires 40 times before lunch is the case caching was built for.

Budgets help even when the cache misses. A miss still bills full input. The cap keeps that miss from turning into twelve more misses on the same stuck run.

| Control | What it changes | What it leaves alone |
| --- | --- | --- |
| Prompt caching | Price of a repeated prefix | The model's judgment on a hard ticket |
| Token budget | How far one run may go | The published rate on the model card |
| Tool-step cap | How many lookups one run may make | The first honest lookup the job needs |
| Retry cap | How many times a failed run may replay | One retry after a real timeout |

Use all four. Caching without a cap still lets a stuck loop burn cheap tokens until they add up. A cap without caching still pays full price for a prefix that never changed.

### A weekday loop that actually uses both controls

Take an inbound-lead agent that drafts a reply and stops for a person. The standing prefix is the offer sheet, the tone rules, and two tools: look up the lead, write the draft. The new tokens are the form fill.

On a clean morning, turn one writes the prefix to cache. Turns two through forty hit that cache if the prefix stayed still and the next lead arrived inside the vendor lifetime. The budget still matters, because a missing CRM row can send the agent into four lookups. Caching makes each lookup cheaper. The tool-step cap keeps the fourth lookup from becoming the twelfth.

That's how a small team keeps Claude Sonnet 5 or GPT-6.2 Sol on the draft. The model stays capable. The prefix stops being billed as new work. The stuck run dies at the cap instead of wandering until someone notices the usage tab.

## Keep the Prefix Still So the Cache Can Hit

A cache hit needs the start of the prompt to match a recent request. Put the standing material first, leave it alone, and append only the new turn.

Vendors match from the beginning. If the first tokens change, everything after them is new work. That's why a timestamp, a shuffled tool list, or a rewritten first sentence kills a cache that was working an hour ago.

I treat the standing prompt like a printed sheet on the desk. You don't reprint the sheet because today's lead has a different last name. You put the lead under the sheet.

If two agents share a host, give each agent its own standing prefix. Mixing two jobs into one prompt makes the prefix longer and less stable. A lead agent and a support agent should not share a rulebook just because they share an API key. Separate prefixes cache better, and a miss on one job stays on that job.

### Front-load the material that never changes

Standing instructions go first. Tool schemas go next, in a fixed order. Reference text the job always needs comes after that. The new user message, the new record, and the latest tool result go last.

[Anthropic's prompt caching docs](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) say caching covers the full prefix of tools, then system, then messages, up to the cache breakpoint. [OpenAI's caching guide](https://developers.openai.com/api/docs/guides/prompt-caching) says cache reuse requires the entire rendered prefix to match, and that a change before a breakpoint stops the later prefix from matching.

[xAI's prompt caching cookbook, dated October 5, 2026](https://docs.grok.com/cookbook/examples/prompt-caching), shows the same failure in a long chat. Putting the current time at the top of the system prompt made the same chat cost 2.2 to 2.9 times as much in their runs, because the prompt never started the same way twice. xAI also tells you to set `prompt_cache_key` or the `x-grok-conv-id` header so related requests land on the same server.

### Habits that break a hit

These are the breaks I actually see on small-team agents:

- A clock or request ID at the top of the system prompt
- Tool schemas rebuilt in a new order on every run
- A "helpful" rewrite of the standing rules after one bad draft
- History that gets summarized in place, so the prefix no longer matches
- Parallel first requests sent before the first response has started

Anthropic notes that a cache entry becomes available only after the first response starts. If you fire ten identical first requests at once, nine of them can miss. Wait for the first response, then send the rest.

### Minimum length before a cache even exists

A short prompt may skip caching entirely. Anthropic's docs list a 1,024-token minimum for Claude Sonnet 5, and 512 tokens for Claude Sonnet 5.5 and Claude Sonnet 5.6. OpenAI's guide sets 1,024 tokens as the minimum cacheable prompt length for GPT-5.6 and later. Google's [Gemini context caching docs](https://ai.google.dev/gemini-api/docs/caching) set 4,096 input tokens as the floor on Gemini 3.8 Flash and Gemini 3.1 Pro Preview.

If your standing prefix sits just under the floor, padding it with junk is the wrong move. Tighten the job, or accept that this prompt is too short to cache. A 300-token labeler doesn't need a cache. It needs a cheap model and a short reply.

### One real run you can read this afternoon

Copy one finished run from the agent you already have. Look at the first request and the second request. The standing instructions and tools should match byte for byte at the front. The only new material should be the new record or the latest tool result.

Then read the usage fields on the second response. Cached tokens above 0 means the prefix hit. Cached tokens at 0 means you still have work to do on order, length, lifetime, or a timestamp at the top. Do that read before you change the model ID. The usage fields tell you whether you have a caching problem or a model-price problem.

Keep that copied run. It's the baseline. After you fix the prefix, run the same job again and compare cached tokens, uncached tokens, tool steps, and whether the draft still passed. That's a real check. A vibe from the monthly invoice is a late check.

## What Each Vendor Publishes for Cache Reads and Writes

Each vendor prices a cache hit below the normal input rate, and several of them charge extra the first time they write the prefix. Read the model card you actually run. Don't copy a rate from a different ID.

I opened these pages for this post. Standard tier, per million tokens, unless the vendor says otherwise.

| Vendor and model | Normal input | Cache hit | Write or note | Source |
| --- | --- | --- | --- | --- |
| Claude Sonnet 5 | $2 | $0.20 | 5-minute write $2.50, 1-hour write $4 | [Anthropic prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) |
| Claude Sonnet 5.5 | $2 | $0.10 | 5-minute write $2.50, 1-hour write $4 | Same Anthropic page |
| GPT-6.2 Sol, short context | $2 | $0.10 | 30-minute write $2.50, 12-hour write $5 | [OpenAI API pricing](https://developers.openai.com/api/docs/pricing) |
| Gemini 3.8 Flash | $0.75 through Dec 31, 2026 | $0.075 through Dec 31, 2026 | Implicit cache, 90% off, no storage fee | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| Grok 4.6 under 200k | $2 | $0.50 | Cached tokens billed at the cached rate | [xAI API pricing](https://docs.x.ai/developers/pricing) |

Claude Sonnet 5 still lists a $0.20 cache hit on Anthropic's table. Sonnet 5.5 and Sonnet 5.6 list $0.10. GPT-6.2 Sol lists $0.10 cached input on short context. Gemini 3.8 Flash lists $0.075 cached input through December 31, 2026, then $0.15 starting January 1, 2027, on the same pricing page. Grok 4.6 lists $0.50 cached against $2.00 input under 200k prompt tokens.

Those are published rates. They are the numbers I put next to a token count. The monthly invoice still belongs on the parent ledger, after you count your real runs.

### Lifetimes that decide whether a hit is even possible

A cache that expires before the next run is a write you paid for and never reused. Anthropic's default lifetime is 5 minutes, refreshed at no extra cost when the cached content is used. A 1-hour write costs more and, on Anthropic's pricing page, pays off after two reads. OpenAI's default write lifetime on GPT-5.6 and later is 30 minutes, with a 12-hour option at a higher write rate.

Gemini's implicit cache is opportunistic. Google says entries have a best-effort lifetime of up to 24 hours in memory, and that priming or keep-alive requests do not guarantee a prefix stays cached. Send requests with a shared prefix close together in time.

xAI says cache entries can be evicted at any time due to server load or restarts. Set the conversation key, keep the prefix still, and build the agent so a miss still works.

### How to confirm a hit on the response

Don't guess from the invoice at month-end. Read the usage fields on the response.

- Anthropic: `cache_creation_input_tokens` and `cache_read_input_tokens`
- OpenAI: `usage.input_tokens_details.cached_tokens`
- Gemini: `usage.total_cached_tokens`
- xAI: `cached_tokens` under the prompt or input token details

If those fields stay at 0 across a run that should have reused a prefix, the cache is not on, the prompt is under the minimum, or the prefix changed. Fix that before you shop for a cheaper model.

### Writes, hits, and the first turn of the day

The first run after a quiet stretch often pays a write. That's normal. The second run is the one that tells you whether the write was worth it. If the team only fires the agent twice a day, six hours apart, a 5-minute Anthropic cache will miss every time. A 1-hour write, or a vendor with a longer default, may be the honest setting for that rhythm.

Match the lifetime to the real gap between runs. A weekday agent that fires every few minutes wants the short default. A morning batch and an afternoon batch may need the longer write. Paying for a long write the agent never reuses is waste. Paying a full fresh prefix because the short cache expired is also waste.

I check the gap on a real day. Count the minutes between runs on Monday. Then pick the lifetime. Don't pick the lifetime from a launch video.

If Monday's runs bunch up in the morning and then go quiet until 3 p.m., the morning cluster can hit a short cache and the afternoon start will miss. That's fine if you expect it. Write the prefix once at the start of each cluster, then keep the rest of that cluster still. Don't rewrite the standing prompt between the morning and the afternoon just because someone had a new idea at lunch.

## Where Should Token Counts Sit on an AI Agent Scorecard?

**Token counts sit in the cost column, after pass or fail is already decided.** A cheap wrong draft still fails. An expensive correct draft still passes, and the tokens go on the bill. I already drew that line on [evaluating AI agents by outcome](/blog/evaluating-ai-agents-by-outcome-the-eval-h%61rness-that-measures-business-impact-n).

The scorecard's job is to tell you whether the agent did the work. Token counts tell you what that work cost. Mixing the two makes a team chase a lower token number and ship worse drafts.

I still log tokens on every run. I log cached tokens next to uncached tokens, because a rising uncached share is how I catch a broken prefix. I log tool steps and retries next to that, because a cache hit on a 12-step loop can still cost more than a cache miss on a 3-step loop.

### The columns I actually keep

| Column | What it answers | Pass line? |
| --- | --- | --- |
| Done sentence | Did the record in the system of record match the job? | Yes |
| Human rewrite | Did a person have to fix the draft before send? | Yes, if the job requires a clean draft |
| Uncached input tokens | Did the prefix miss? | No |
| Cached input tokens | Did the prefix hit? | No |
| Output tokens | Did the reply stay inside the cap? | No, unless the cap itself is the rule |
| Tool steps and retries | Did the loop wander? | No, unless the cap itself is the rule |

Token counts earn a look when the pass rate is already honest. If the agent is failing the job, a cheaper miss is still a miss.

Review those columns once a week on a small team. Monday is enough. If cached tokens dropped and pass rate held, the prefix moved. If pass rate dropped and tokens stayed flat, the job or the tool list is wrong. Those are different fixes, and the scorecard is how you tell them apart.

### How many real tasks before the eval is useful

Start with 20 to 50 tasks pulled from real failures. That's the bar I used on the outcome-eval page, citing Anthropic's January 9, 2026 guidance. A token budget tuned on five polite demo prompts will look fine and then blow up on the first messy Monday queue.

Pull the tasks from the support inbox and the bug list. Include the runs that retried, the runs that hit the cap, and the runs that missed the cache. Those are the runs that teach you whether the budget is tight enough and the prefix is still stable.

A scorecard with only token totals will praise a cheap failure. A scorecard with only pass or fail will hide a prefix that started missing on Thursday. Keep both. Decide pass or fail first. Then read the token columns on the runs that passed and the runs that failed. The expensive pass tells you where to trim. The cheap fail tells you the model or the tool list is wrong.

## Caps, Retries, and the Loop That Burns the Budget

Most runaway bills I see are loops. The model calls a tool, gets an empty result, calls it again, and the framework resends the whole transcript each time.

A cache hit on that loop still costs money. Cheap tokens times twelve steps is still a bill. The budget has to stop the loop, and the tool list has to stop the agent from calling a lookup it already ran.

I cap identical tool calls. If the CRM lookup returned nothing, the next step is a person or a different path. It is not the same lookup with a slightly reworded query.

A small team should write that rule in the standing prompt and in the host settings. The prompt tells the model to stop. The host setting kills the run if the model ignores the prompt. One of those without the other is how a polite instruction still burns a lunch hour of tokens.

### Retry rules that protect the prefix

A retry should reuse the same standing prefix. If the framework rebuilds the system prompt on retry, you pay a cache write again and lose the hit. Keep the prefix still on retry the same way you keep it still on a clean turn.

One retry after a timeout is reasonable. A retry after a policy refusal is usually a waste. A retry after an empty search needs a new fact, or it needs to stop.

| Event | What I allow | What I stop |
| --- | --- | --- |
| Tool timeout | One retry with the same prefix | A third timeout on the same call |
| Empty lookup | One narrower follow-up if the job needs it | The same lookup with new adjectives |
| Policy refusal | Stop and hand to a person | A reworded prompt that tries to sneak past |
| Cap reached | Stop, log the tokens, queue the run | Raising the cap in the middle of the run |

Raising the cap mid-run teaches the agent that the ceiling is a suggestion. Change the cap on the next deploy, after you read why the run hit it.

### History that grows until the cap trips

Multi-turn agents get heavier because history sits in the prefix. That's fine for a short thread. It's expensive when a weekday agent keeps every tool dump from the last 40 turns.

Trim or compact history on a schedule you choose, and do it after the standing instructions and tools. If you compact by rewriting the start of the prompt, you break the cache. If you never compact, the input cap will trip on a job that used to fit.

OpenAI's caching guide notes that compaction can replace earlier conversation content and prevent reuse from the first changed token onward. Plan the compact step so the standing prefix stays intact.

### What a person should see when a run stops

When the budget trips, the queue note should name the cap that fired, the token counts, and the last tool call. A person can then tell a fat prompt from a stuck lookup in one glance. If the note only says "run failed," the team will raise the cap or swap the model, and the real leak stays in place.

I want that note short enough to read between jobs. Cap name. Input tokens. Cached tokens. Last tool. That's enough to pick the next fix.

If the same cap trips three times in a morning, stop the agent and read those notes before lunch. Three identical trips means the job, the tool, or the prompt is wrong. Letting it keep tripping is how a budget becomes a slow leak instead of a stop.

## A Small-Team Checklist Before You Drop to a Weaker Model

Run this list before anyone changes the model ID. Most "the model is too expensive" complaints on a small team are prefix waste, missing caps, or a cache that never hits.

I use this on a weekday agent before I touch the rate card.

1. The standing instructions, tools, and reference sheet sit at the front of the prompt, in a fixed order.
2. No timestamp, request ID, or rewritten first sentence sits above that prefix.
3. The prefix clears the vendor's minimum cacheable length for the model you actually run.
4. Usage fields on a second identical run show cached tokens above 0.
5. One run has a max input cap, a max output cap, a max tool-step cap, and a max retry cap.
6. An identical tool call cannot fire twice on the same empty result.
7. Token counts sit on the scorecard as cost, after pass or fail is decided.
8. The model ID stays the one that finishes the job, unless the job itself got simpler.

If any of the first six fail, fix that before you shop. A weaker model on a broken prefix is still a broken prefix.

Print the checklist and keep it next to the agent. When someone asks to "just switch to the cheaper model," run the eight lines first. Most weeks the answer is a timestamp, a missing cap, or a cache that never turned on.

### What a small team can do in one afternoon

Pick one live agent. Copy one real run. Check whether the second turn shows cached tokens. Add the four caps if they're missing. Move any timestamp below the standing prefix. Then run the same job again and read the usage fields.

That's enough to know whether caching is actually on. You don't need a new platform, a new model family, or a rewrite of the whole agent.

Do that afternoon check on the live agent. A staging prompt with dummy leads can hide a timestamp that only appears in production. Read the production usage fields. That's the cache the bill will use.

### When a cheaper model is the right call

A cheaper model is right when the job is a label, a route, or a short extract, and a workhorse model is wasted on it. Split that step onto the cheaper ID. Keep the capable model on the draft, the judgment, and the messy ticket.

Don't put the cheaper model on the hard step just because the usage tab looked high last week. Read the cached-token fields first. If they were 0, you were paying full price for a prefix that should have been cheap.

### Split the cheap step and keep the capable draft

A lot of weekday agents mix two jobs in one loop. One step labels or routes. The next step writes a draft a customer might see. Those two steps do not need the same model, and they do not need the same prefix.

Put the label step on the cheaper ID with a short prompt. Put the draft step on the capable ID with the full rulebook and a cache. The label step may never clear the cache floor, and that's fine. The draft step is where a stable prefix and a token cap earn their keep.

That split is how a small team cuts the token line without making the customer-facing draft dumber. The cheap model does the cheap work. The capable model keeps the judgment.

Write the split on the same sheet as the caps. Label step, model ID, short prompt. Draft step, model ID, standing prefix, cache check. A person covering for you on Friday should be able to see which step is allowed to be cheap.

For a non-technical team still picking a first hosted product, the platform choice lives on [the best AI agent tool for a small team with no developers](/blog/best-ai-agent-platform-for-a-non-technical-team-in-2026). This page assumes the agent already runs and the token line is the thing you can still cut.

## Frequently Asked Questions

### What tools does the Pi coding agent start with?

**The default enabled tools are `read`, `bash`, `edit`, and `write`.** The Pi command-line docs say that list holds unless `defaultTools` changes it. Extra tools such as `grep`, `find`, and `ls` exist and stay off until you turn them on. A coding agent with a short default tool list also keeps the standing prefix shorter, which matters once you start caching that prefix across turns. Leave the extras off until a brief actually needs them.

### What tools do I need to build an AI agent?

**You need a model, a standing instruction sheet, a short tool list, a place the run can live, and a person who can stop a send.** A small team can start with one hosted agent product or one workflow host plus an API key. Add tools only when the job cannot finish without them, because every extra schema sits in the prefix and raises the cost of a cache miss. Put a token cap on that first build so a stuck lookup cannot wander.

### Which tools should a Hermes Agent outreach cron job be allowed to use?

**The draft job gets the file toolset only, and a find job may add web only for URLs already in the queue file.** A browser that is already logged into a social account is a send path, even if today's prompt says not to use it. A tight tool list also keeps the cron prefix stable, so a cache hit stays possible from run to run. Keep send tools off that cron even if the draft looks ready.

### Should I add another tool when a no-code agent gives a wrong answer?

**No. Adding a tool gives the agent another action it can call, and it can call that tool more than once in the same run.** Check the connection, the credit balance, and the approval setting first. A wrong answer with a dead login is a broken account screen. A new tool makes the prefix longer and gives a stuck loop one more way to spend tokens. Fix the break you can already see before you widen the tool list.

### What are the top AI agent tools every business owner should know about in 2026?

**Know four, and buy one.** Hyperagent for a named repeating job. Abacus ChatLLM for a shared chat seat. n8n for a fixed workflow if you already live there. A framework such as LangGraph or CrewAI only after a developer owns it. The Assistants API is a name to recognize so you can refuse it as a starting point, because OpenAI sunset it on August 26, 2026. After the product is live, the token controls on this page still apply.

### Can a no-code agent work in test chat and fail for real customers?

**Yes. A flow can succeed in test chat and still fail on the channel the customer actually uses.** Microsoft has documented Copilot flows that work in test chat and fail in Teams, on a website, or on an autonomous run when the environment has no credits. Retry the screen the customer used. A green test chat is a weak eval, and it tells you nothing about cache hits or token caps on the live path. Read a real customer run before you call the agent cheap or expensive.

### What is OpenAI Assistants API and how does it compare to other agent tools?

**The Assistants API is gone. OpenAI's deprecations table lists a shutdown on August 26, 2026, with the Responses API and Conversations API as the replacement.** Do not start a business agent there. New OpenAI agent work belongs on the Responses API, where you pass the model, instructions, and tools on the request and can actually use prompt caching on a stable prefix. Keep those instructions in a standing developer message if you want later turns to reuse them.

### What is the best AI agent tool for a small team with no developers?

**A small team with no developers should buy one hosted product for one named job, then put a token cap and a human gate on that job.** Hyperagent fits a repeating named job. Abacus ChatLLM fits a shared chat seat. n8n fits a fixed workflow if the team already runs it. The product choice does not replace a stable prefix, a cache check, or a cap on tool steps. Buy the product that can run the job, then read the usage fields on the second live run.

### How do AI agent platforms compare on pricing for business use in 2026?

**Compare the published seat or credit sticker, then add the token line with cache hits counted separately from fresh input.** Hosted products print a monthly or per-user price. API loops print a per-million-token rate, plus a cheaper cached-input rate when the prefix hits. Open the vendor page, count your real runs, and put cached tokens on their own row. The parent monthly ledger is where those unit prices become a bill you can defend.

## Get the Weekly Agent Economics Notes

I send one email a week with one real agent setup, one cost control, or one AI visibility breakdown from the work I run at Spurlock Studios LLC. Token budgets, cache hits, and the rest of the weekday agent stack show up there as operator notes you can use on Monday.

You can join the list on the [contact page](/contact), and every new post also publishes to the [site feed](/feed.xml). If this week's agent bill looks high, start with the prefix and the cap before you change the model.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next breakdown in your inbox, sign up on that page.
