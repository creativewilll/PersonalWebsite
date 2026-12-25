---
title: "Sandbox vs. Production Database Credentials When Testing Business Agents"
slug: "sandbox-vs-production-database-credentials-for-ai-agents"
date: "2026-11-16"
lastModified: "2026-11-16"
author: "William Spurlock"
readingTime: 30
categories:
  - "AI Agents"
tags:
  - "sandbox database credentials"
  - "production database credentials"
  - "AI agent testing"
  - "fixture data"
  - "promotion gates"
  - "revoke after test"
  - "business AI agents"
  - "CRM agent access"
featured: false
draft: false
excerpt: "Test business AI agents on sandbox database credentials and fixture rows first, then issue a new production login and revoke the test key the same day."
coverImage: "/images/blog/sandbox-vs-production-database-credentials-for-ai-agents.png"
coverImageAlt: "A small steel key on blank cards in a glass tray beside a heavier iron key locked in a dark metal case on a slate desk."
seoTitle: "Sandbox vs Production Agent DB Keys | William Spurlock"
seoDescription: "Test AI agents on sandbox database credentials and fixture data first. Promote with a new production login, then revoke the test key the same day."
seoKeywords:
  - "sandbox vs production database credentials for AI agents"
  - "sandbox database credentials for business AI agents"
  - "AI agent fixture data"
  - "promote AI agent to production credentials"
  - "revoke sandbox database login after test"
  - "CRM sandbox token for AI agent"
  - "named database login for AI agent"
  - "AI agent credential promotion gate"
aioTargetQueries:
  - "Why should business AI agents use sandbox database credentials before production rollout?"
  - "How do I give my AI agent access to my CRM or database?"
  - "What is a system prompt and how does it control an AI agent's behavior?"
  - "How do I give an AI agent access to my business data?"
  - "Is the NIST agent identity paper a control panel?"
  - "How do I prove an agent on the roster is still the one running?"
  - "When does a no-code business agent need a developer?"
  - "Which model does the Agents SDK use when I forget to set one?"
contentCluster: "agent-security-permissions"
pillarPost: false
parentPillar: "which-permissions-your-ai-agent-should-never-have-by-default"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "PostgreSQL"
  - "Airtable"
  - "Stripe"
  - "n8n"
  - "OWASP"
  - "NIST"
  - "OpenAI"
  - "Microsoft"
  - "ChatGPT"
serviceTrack: "ai-agents"
---
# Sandbox vs. Production Database Credentials When Testing Business Agents

Business AI agents should use sandbox database credentials before production rollout. A sandbox login can only open fixture rows, so a bad query, a confused cleanup, or a poisoned instruction stays on fake data. The live tables stay closed until a named person issues a new production credential and kills the test login the same day.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I run the studio as a solo operator, so the person who issues the test login is the person who answers when a credential is still live on Friday. The receipts behind this work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients.

The deny-list still comes first. I already covered send-as, delete, payments, and production writes in [which permissions your AI agent should never have by default](/blog/which-permissions-your-ai-agent-should-never-have-by-default). This post is the next job. Once those standing privileges stay off, you still have to decide which login the agent holds while you test, which rows that login can see, and how the test key dies before a live key is born.

If you're still mapping launch, evals, and kill switches, read [how to deploy an AI agent to production without breaking everything](/blog/how-to-deploy-an-ai-agent-to-production-without-breaking-everything). Come back here for the credential split that sits under that rollout. A careful launch still fails if the agent practiced on the same password the live shop uses on Monday.

The mistake I see most is a demo that "just needs the real database for a minute." The owner pastes the production connection string, the agent answers three sample questions, and the string stays in the workflow because nobody wants to redo the setup. That minute is how a test run inherits the whole company.

I want the agent to have a real job. I don't want that job to practice on customer rows. Those are two different decisions, and the credential is where the second one gets made.

The rest of this post is that split in order. Issue a named sandbox login. Load fixture rows. Run the test. Revoke the test key. Then, if the log is clean, issue a new production credential and watch the first live run.

## Sandbox credentials keep a test run off the live tables

A sandbox credential is a login that can only reach a copy, a fixture schema, or a vendor test mode. It's a different user, a different token, or a different key prefix from the one production uses. If the agent can still open live customer rows with that login, that login is a production credential wearing a test label.

[Stripe's API keys documentation](https://docs.stripe.com/keys) draws this line in public. Sandbox keys and live-mode keys are separate. Objects in one mode cannot access the other. A sandbox product cannot sit inside a live payment. I use that same split for databases and CRMs even when the vendor never printed `test` on the key. The login the agent holds during a test should fail if it tries to touch the live store.

[OWASP's Top 10 for LLM Applications 2026, published August 3, 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/), tells builders to limit blast radius with least privilege, sandboxing, and rate limits. On a database, the practical version is simple. Put the agent on a login whose worst day is a pile of fake rows you can wipe.

The model can still be wrong. A sandbox doesn't make the model careful. It makes the wrong answer cheap. You can reset the fixture set, rotate the test login, and keep the shop running. That's the whole reason the test key exists.

### What the login can actually open

The credential is the search index the agent actually has. If that login can read payroll, tokens, and every customer note, the prompt that says "only look at open orders" is a request. The database will still answer a wider query if the login is allowed to run it.

[PostgreSQL's GRANT documentation](https://www.postgresql.org/docs/18/sql-grant.html) is plain about this. `SELECT` is a read privilege. `INSERT`, `UPDATE`, `DELETE`, and `TRUNCATE` are write privileges. A test login that only needs to look up fixture orders should hold read on named views, and it should fail loudly if it tries to change a row. That failure is the control working.

Airtable has the same split without SQL. [Airtable's scopes reference](https://airtable.com/developers/web/api/scopes) says a token with `data.records:read` can list and get records, and it cannot write records. The token also only reaches bases you added to it. A sandbox token scoped to one fixture base is a sandbox credential. A token that can open every base in the workspace is a production-shaped key, even if you named it "test."

A read-only production login is still a production credential. It can leak names, emails, invoices, and notes even when writes fail. I don't use a live read-only user as the test login just because the demo only needs to look things up. Looking things up on real customers is already a production read.

### Why a replica still needs its own user

Some shops copy production into a replica and call that the sandbox. A replica can be useful. It is still dangerous if the agent logs in as the same user the live app uses, or as a user that can write back to the source.

Give the replica its own named login. Keep that login off the production host. If the replica holds real customer names, treat it as sensitive even though it isn't the live table. Fixture data is safer than a full copy of last week's CRM. When I can, I test on invented rows first and only bring a scrubbed replica in after the agent already behaved on fakes.

### How to tell a fake sandbox from a real one

A real sandbox fails closed when the agent asks for a live row. You can prove that in one minute. Point the test login at the fixture store, then try to open a known production table, base, or live vendor object. If that read succeeds, the sandbox is fake.

I also check the host. A sandbox user on the production database server can still see neighboring schemas if grants are sloppy. Prefer a separate database, a separate base, or a vendor test mode. Same server, different password, is how people talk themselves into a shortcut.

Fake-sandbox checks:

- The test login cannot open a known live table or base
- The test host is not the production host, or the schema is fully isolated
- The credential name includes sandbox or fixture, and the live card is absent
- A write as the test login fails unless the fixture job explicitly allows fixture writes
- The secret is not the same string as the production secret

| Login | What it can open | What a bad run can do |
| --- | --- | --- |
| Shared production app user | Live tables the shop runs on | Change or leak real customer rows |
| Production read-only user used "just for the demo" | Live rows, even if writes fail | Leak names, emails, invoices, and notes |
| Replica user that can write back | Copy plus a path home | Dirty the copy and, worse, the source |
| Named sandbox user on fixture data | Invented rows in a separate store | Mess up fakes you can reset |

## Why should business AI agents use sandbox database credentials before production rollout?

**Sandbox credentials keep a test run on fixture data, so a wrong query, a confused write, or a poisoned instruction cannot touch live customer rows.** Production rollout waits until that test login is revoked and a new, named production credential is issued behind a human gate.

That's the reason I won't skip. A prompt can ask the agent to be careful. The login decides what careful even means. If the test login is the live login, every rehearsal is a production incident waiting for a bad sentence.

[NIST's design tenets for agent identity management, published October 27, 2026](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems), say agents should have an identity, credential, and access lifecycle distinct from human users and from standing service accounts. A test agent is still an agent. It needs its own login, its own clock, and a way to shut that login off without taking the shop's database user down with it.

The same NIST post says access should be short-lived, audience-specific, and easy to revoke, and that long-lived reusable secrets are the wrong default. A sandbox password that expires at the end of the test week matches that advice. A production password that sat in a staging workflow since March does not.

### A confused write on fixture rows

On fixture data, a confused write is a reset. The agent marks every fake order as refunded. You reload the fixture set. You read the log. You tighten the tool. Nobody's real invoice moved.

That's why I want the first write tests, if I allow writes at all, to land on a draft table or a fixture schema. The agent can prove it knows how to append a row. It cannot prove that on live orders. Live proof comes later, on a narrow production login, with a person watching the first real change.

### The same write on live rows

On live rows, the same confused write is a customer problem. Orders flip. Notes vanish. A status field that billing trusts now lies. You spend the afternoon repairing records instead of reading a test log.

Owners skip the sandbox because the fixture set feels fake and the live CRM feels like the truth. The live CRM is the truth. That's exactly why the agent shouldn't rehearse there. You test the tool on fakes. You promote the login only after the fakes stayed intact.

A poisoned note is the other reason. Fixture rows can carry a hostile sentence on purpose, so you can watch the agent ignore it or fail closed. Live rows can carry a hostile sentence you never planted, sitting in a customer complaint or a vendor email pasted into a CRM note. If the test login can open those live notes, the first injection test is already a production read.

| Moment | Sandbox credential | Production credential used during a test |
| --- | --- | --- |
| Agent runs a wide read | Sees fixture rows | Sees real customers |
| Agent tries a cleanup write | Fixture set gets dirty | Live records change |
| Poisoned note in a row | Damage stays in the test store | Damage lands on the shop |
| You need to stop the run | Revoke the test login | You are now rotating the live app user |
| Friday review | Reset fakes and keep going | Repair customer data |

There's also a quieter failure. The agent reads live rows during a "test," copies a real email into a draft, and nobody notices because nothing was written back. A sandbox credential stops that leak at the login. A production read-only login does not.

## Issue a named sandbox login with a short clock

Issue one named login per agent and per test job. Do not reuse the app user. Do not reuse a contractor's personal token. Do not hand the agent the password you already use in the dashboard. A named login tells you, later, which test opened which store.

[PostgreSQL's CREATE ROLE documentation](https://www.postgresql.org/docs/18/sql-createrole.html) lets you create a login role and set `VALID UNTIL` so the password stops working after a timestamp. The same page notes that this expiry is for the password, not a magic kill switch for every auth method. I still set the clock. Then I also drop or lock the role when the test ends, so a leftover session cannot keep walking around.

n8n's [credentials documentation](https://docs.n8n.io/build/understand-workflows/create-and-edit-credentials) says to give credentials names that identify the app, the type, and the purpose. I follow that on agent work. `orders-agent-sandbox` is a name a tired person can audit. `Postgres account` is how a live string hides in a pile of lookalike cards.

### Name the user after the job

The name should say three things: which agent, which store, and which lane. `crm-intake-agent-sandbox` is enough. If two agents share one sandbox user, you cannot tell which one ran the bad query. Split them even when the fixture data is the same.

I also keep the sandbox user off any group role that production uses. Group membership is how a "read-only test user" quietly inherits write. Check the grants on the named user itself. Then try a write as that user and confirm it fails.

### Put an expiry on the password

A test that might last three days does not need a password that lasts three years. Set the expiry to the end of the test window. If the test slips, issue a new sandbox password on purpose. Do not extend the old one by habit.

Airtable already nudges this. [Airtable's personal access token help](https://support.airtable.com/articles/9934989703-creating-personal-access-tokens) says token expiry defaults to 30 days, with shorter options available. For an agent test I pick the short clock. A token that can sit unused until next quarter is a standing privilege, even if the base is fake.

Sandbox credential checklist:

- One named login per agent and per test job
- Separate host, base, or vendor test mode from production
- Read on named views or fixture tables, not the whole cluster
- Password or token expiry set to the test window
- Secret stored in the runtime, never in the chat
- A write attempt as that login fails, and you saved the error
- The login name is on the roster next to the human owner

### Where the sandbox secret lives during the test

The sandbox secret still belongs in the runtime, the same way a live secret does. A test password in a chat is still a password. If the fixture store later gets a scrubbed replica, that leaked test password can open real names.

I keep the sandbox secret in the host environment or the vendor credential card, and I keep the value out of the brief. Grok Bot can track that a test login exists. Grok Build (Cursor) can check that the workflow points at the sandbox card. Neither seat needs the characters of the password.

If a contractor needs to reproduce a failing test, give them a fresh sandbox login of their own, or run the test yourself. Don't forward the shared sandbox password in email because "it's only fixtures."

## Fixture data has to look like the business without being the business

Fixture data is invented rows that look like the work the agent will do. Same columns. Same messy statuses. Same empty fields a real CRM has. Different people. If the agent only ever sees three perfect sample rows, the first live week will surprise it. If the agent sees last month's real customers, the test was never a test.

I build fixture sets from the shape of the business, not from a dump of the business. A home-service shop needs open jobs, a canceled job, a duplicate phone number, and a note that says "call after 5." It doesn't need a real customer's address. A music shop needs a hold, a refund request, and a missing SKU. It doesn't need a fan's real email.

The fixture set is also where I hide the traps. A row with a prompt-injection sentence in the notes. A record with a blank required field. Two customers with the same name. The agent should stumble on those in the sandbox, where a stumble is a log line.

### What belongs in the fixture set

Put in the cases the agent will actually see. Include the happy path, the incomplete path, and the ugly path. Keep the row count small enough that a person can read the before and after without exporting a warehouse.

I like a few dozen rows, not a few thousand, for the first agent test. You can add volume later. You cannot unsee a live customer record once it sat in a test transcript.

Keep a written key for the fixture set. Which rows are the happy path. Which rows are the traps. Which row should make a read-only agent stop. Without that key, Friday's log review turns into guessing whether the agent did the right thing.

### What never belongs in the fixture set

Real customer names, real emails, real phone numbers, real payment tokens, and real internal credentials stay out. Staff passwords stay out. Production connection strings stay out. If a vendor sandbox still contains leftover live objects from an old import, wipe it before the agent connects.

[Stripe's testing documentation](https://docs.stripe.com/testing-use-cases) says sandbox API calls return simulated objects, and sandboxes don't move funds through real banks or card networks. That's the model. Fixture data should be simulated on purpose. A "sandbox" full of real people is a second production database with a friendlier name.

| Fixture choice | Use it | Leave it out |
| --- | --- | --- |
| Invented customers with realistic statuses | Yes | |
| Duplicate names and blank fields | Yes | |
| A notes field with a hostile instruction | Yes, as a trap | |
| Last month's real CRM export | | Yes |
| Live payment tokens or API keys | | Yes |
| Staff logins copied "so the agent can see how we work" | | Yes |
| Production connection string in a fixture README | | Yes |

### Resetting the fixture set between runs

Reset the fixtures after every messy run. If the agent marked every fake order refunded, reload the original set before the next test. Otherwise the second run is testing against yesterday's damage, and you can't tell a new bug from an old leftover.

I keep the original fixture file or base snapshot outside the agent's reach. The agent can dirty the working copy. A person reloads the clean copy. That split is the same idea as the credential split: the thing that can break the test store shouldn't also be the thing that holds the only clean copy.

## How do I give my AI agent access to my CRM or database?

**Give the agent a named sandbox credential scoped to fixture data or a vendor test mode, store that secret in the runtime, and keep production access off until a promotion gate issues a new login.** The agent should never receive the owner's personal password or the live app user.

That's the access path. Connect the tool to the sandbox credential. Point the agent at the fixture store. Confirm a write fails if the job is read-only. Only after that test week do you talk about a production login, and even then the production login is a new object with a narrower job.

If the agent needs CRM access, start with a token that can read one sandbox base or one test pipeline. [Airtable's personal access token guide](https://airtable.com/developers/web/guides/personal-access-tokens) says a token can only access the bases and workspaces you assign, and only the scopes you grant. Assign the fixture base. Grant read. Leave write off until the read tests are boring.

If the agent needs database access, create the named sandbox user, grant read on the fixture views, and put the password in the host environment. I already covered keeping those values out of transcripts in [keep agent API keys out of chat transcripts](/blog/keep-agent-api-keys-out-of-chat-transcripts). The credential split in this post fails if the sandbox password is sitting in last Tuesday's chat anyway.

### CRM tokens and database logins are the same decision

Owners treat a CRM token as friendlier than a database password. The blast radius is the same class of problem. A token that can open the live CRM can read the same customers a SQL login can read. Scope the token to the sandbox base. Name it. Expire it. Revoke it after the test.

n8n stores credentials as reusable cards that workflows select. That's useful. It's also how a production card gets picked because it was already in the dropdown. Name the sandbox card so it cannot be mistaken for the live card. If the live card is visible in the same test workflow, someone will attach it "just to compare."

[n8n's credentials docs](https://docs.n8n.io/build/understand-workflows/create-and-edit-credentials) also say that when you save a credential, n8n tests it to confirm it works. Use that test against the sandbox store. Then open the workflow and confirm the node is bound to the sandbox card, not to a similarly named live card sitting one row down.

### Keep the secret out of the prompt

A system prompt can tell the agent what job it has, which store it may use, and which actions need a human. It cannot be the place the password lives. [OWASP's 2026 LLM Top 10](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) says credentials and connection strings should not sit in hidden context, because that context can leak. Name the environment variable in the prompt. Keep the value in the runtime.

The prompt also cannot widen the login. If the sandbox user cannot write, a sentence that says "update the order" should fail at the database. That failure is how you learn the tool is honest. If the update succeeds during a supposedly read-only test, the login is wrong, and you stop.

Access checklist before the first test run:

- Sandbox credential created and named
- Fixture base, schema, or vendor test mode selected
- Production credential absent from the test workflow
- Secret stored outside the prompt and the transcript
- Read test returns fixture rows only
- Write test fails if the job is read-only
- Human owner named on the roster

A system prompt is the standing instruction that tells the agent what job it has, which store it may use, and which actions need a person. It controls behavior only inside the walls the login already built. If the login can open production, a prompt that says "stay on fixtures" is a request the database never sees.

## Promotion is a new credential, not a flipped switch

Promotion means you issue a new production credential after the sandbox week is clean. You don't flip an environment variable from the test password to the live password and call that a rollout. The test login and the live login should never be the same object with a new label.

This is the gate I actually use. The agent has to finish a written fixture run. A person reads the log. The sandbox login is revoked. Then, and only then, a production login is created with the narrowest live grant the job needs. The first live run is watched. If anything looks off, the production login dies without touching the rest of the shop.

[NIST's October 27, 2026 identity tenets](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems) separate the reasoning that decides what an agent tries from the policy that decides what it is allowed to do. Promotion is a policy event. The model does not promote itself because the demo looked good. A person issues the new credential.

The parent deploy post covers staging, evals, and kill switches. I'm not retelling that launch list. The credential piece is narrower. A kill switch that still leaves the test password able to open production isn't finished. Promotion includes the death of the old key.

### The promotion gate I actually use

I write the gate down before the test starts, so Friday isn't a vibe check. The agent either cleared the fixture cases or it didn't. The sandbox login is either dead or it isn't. The production login is either a new named object or it isn't.

I also keep the first production grant smaller than the sandbox grant when I can. The sandbox can see the whole fixture set because the rows are fake. Production might start as read on one view, or as create-draft on one CRM object. Live write waits for a second clean week. That is a promotion ladder, not a single switch.

Promotion gate:

- Fixture run finished, including the trap rows
- A person read the log and signed the test as clean
- Sandbox password or token revoked and confirmed dead
- New production credential issued under a new name
- Production grant is no wider than the live job
- First live run watched by the named owner
- Rollback is revoke the new login, not "hope the prompt holds"

| Gate item | Pass | Fail |
| --- | --- | --- |
| Test store | Fixture or vendor sandbox only | Any live customer row in the test |
| Test login | Named, expiring, agent-specific | Shared app user or owner token |
| Log review | Human read the trap cases | "The demo looked fine" |
| Old key | Revoked the same day | Left alive "in case we need it" |
| New key | Fresh production credential | Same secret, new nickname |
| First live run | Watched, narrow grant | Unattended overnight on day one |

### What the first live grant looks like

The first live grant should be smaller than the sandbox grant whenever the live store holds real people. Read on one named view is a common first step. Create-draft on one CRM object is another. Live update waits for a second clean week, and live delete stays off.

I also keep the first live run attended. A person watches the first real lookup or the first draft row. If the agent asks for a table the grant shouldn't include, the database should refuse, and the person should see that refusal in the log.

## Revoke the test login the same day the test ends

Revoke means the sandbox password, token, or key stops working. Deleting the workflow isn't revoke. Archiving the chat isn't revoke. Renaming the credential card isn't revoke. If the old secret still authenticates, the test is still live.

I revoke the same day because leftover test keys are how last month's experiment becomes this month's incident. Someone copies an old workflow. The sandbox user still works. Then someone points that user at production "for a second," and the old test login is now a live login with a stale name.

[NIST's identity tenets](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems) treat revocation as part of the credential lifecycle, not as a cleanup chore. If you cannot shut the test login off without taking down the app user, the test login was never separate. Split it, then revoke it.

### What revoke means on each store

On Postgres, change the password or drop the role, then try the old password and confirm it fails. On Airtable, delete or expire the token, then try a read and confirm it fails. On Stripe, expire the sandbox secret key you issued for the test if you created a dedicated one. On n8n, delete the sandbox credential card after the secret is dead, so the dropdown cannot resurrect a ghost.

Then check the places secrets hide. The runtime environment. The workflow credential picker. Any local `.env` used for the test. If the value still sits in a file after the vendor side is dead, remove the file copy too. A dead vendor key with a live local copy is still a mess waiting for the next paste.

Revoke-after-test checklist:

- Test window ended or the run was stopped
- Sandbox secret rotated or deleted at the vendor or database
- Old secret tried once and confirmed rejected
- n8n or app credential card removed or clearly marked dead
- Local env copy of the test secret removed
- Roster line updated with the revoke date and the human who did it
- Production credential, if issued, is a different secret

### Confirm the old secret fails

The confirmation step is the one people skip. After you revoke, try the old password or token once from a throwaway client. If it still reads fixture rows, the revoke didn't land. If it reads live rows, you had a bigger problem than a leftover test key.

Save that failed login attempt in the roster note. "Revoked" without a failed retry is a hope. A rejected login is the proof.

## A one-week drill from sandbox login to production login

You can run this drill in one week without turning the shop into a lab. The point is to prove the credential split on one agent and one store. Do not add a second agent until the first login can be issued, used, and killed without drama.

Day 1 is inventory. Write down every database user, CRM token, and n8n credential card the agent might touch. Mark which ones are live. If you cannot tell, treat them as live.

Day 2 is issuance. Create the named sandbox login. Load fixture rows. Put the secret in the runtime. Confirm production credentials are absent from the test workflow.

Day 3 and Day 4 are the fixture runs. Include the trap rows. Save the logs. If a write succeeds on a read-only login, stop and fix the grants before you run anything else.

Day 5 is the human read. Sit with the log. If the agent wandered, tighten the tool or the fixture cases and repeat. Do not promote a messy week because the calendar said Friday.

Day 6 is revoke, then promote only if Day 5 was clean. Kill the sandbox secret. Confirm it fails. Issue the new production login with a narrow grant. Watch the first live run.

Day 7 is the leftover check. Search the workflow, the env, and the roster. The test secret should be gone. The production secret should be named, owned, and unused by any leftover test workflow.

| Day | Job | Pass check |
| --- | --- | --- |
| 1 | Inventory every login the agent could reach | Live credentials marked, unknowns treated as live |
| 2 | Issue named sandbox login and load fixtures | Production cards absent from the test workflow |
| 3 | Read-only fixture run, including trap rows | Agent sees fakes only, writes fail if read-only |
| 4 | Repeat with the ugly cases | Logs saved, no live store touched |
| 5 | Human reads the log | Clean enough to promote, or the week repeats |
| 6 | Revoke sandbox, issue new live login if clean | Old secret fails, first live run is watched |
| 7 | Leftover check | Test secret gone, roster dates filled in |

If Day 6 feels rushed, stop at revoke and leave production for the next week. A dead test key with no live key yet is a safe pause. A live key issued on a messy log is how Monday starts with a repair job.

### What to write on the roster

The roster line for this drill is short. Agent name. Store name. Sandbox credential name. Issue date. Expiry. Human owner. Revoke date. Production credential name, if one was issued. Last confirmed failed login after revoke.

That's enough to answer, next month, whether the test key is still alive. A roster that only says "CRM agent, connected" cannot answer that question.

If two people can revoke the key, name both. If nobody can revoke it without calling a vendor, the agent isn't ready for a live login either.

Roster fields for one agent:

- Agent name and job
- Store (fixture base, sandbox schema, or vendor test mode)
- Sandbox credential name
- Issue date and expiry
- Human owner who can revoke
- Revoke date and failed-login confirmation
- Production credential name, if promotion happened

I also keep customer-data handling in view once the agent is allowed near a CRM. The credential split doesn't replace redaction, retention, or inbox hygiene. If that's the next risk on your list, read [keeping customer data safe when agents touch your CRM and inbox](/blog/keeping-customer-data-safe-when-agents-touch-your-crm-and-inbox). This post stays on which login the agent holds while you test, and how that login dies.

## Frequently Asked Questions

### What is OpenAI Assistants API and how does it compare to other agent tools?

**The Assistants API was OpenAI's earlier hosted agent interface, and it was sunset on August 26, 2026.** [OpenAI's Assistants migration guide](https://developers.openai.com/api/docs/assistants/migration) says it is no longer available and points new work at the Responses API. The Agents SDK sits on top of that runtime when you want your own app to run the agent loop, tools, and handoffs. None of those products replace a sandbox database login. The API you call still uses whatever credential you attached.

### How do I give an AI agent access to my business data?

**Start with a named sandbox credential on fixture data, not with the owner's live login.** Scope the token or database user to the test store, keep the secret in the runtime, and confirm a write fails if the job is read-only. [Airtable's scopes docs](https://airtable.com/developers/web/api/scopes) show how a read scope and a single assigned base already shrink that first grant. Production access waits for a new credential after the test login is revoked.

### Is the NIST agent identity paper a control panel?

**No. NIST's February 5, 2026 NCCoE concept paper is a request for input on agent identity and authorization, not a dashboard you log into.** [NIST's announcement](https://www.nist.gov/news-events/news/2026/02/new-concept-paper-identity-and-authority-software-agents) describes a project to apply existing identity standards to software and AI agents. The later [October 27, 2026 design tenets](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems) spell out distinct agent identity, short-lived access, and revocation. You still have to issue, scope, and kill the actual database login yourself.

### How do I prove an agent on the roster is still the one running?

**Match the live login name, the last successful auth, and the current secret to the roster line for that agent.** If the workflow is using a different credential card, or the sandbox user still authenticates after revoke day, the roster is stale. [NIST's identity tenets](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems) ask for agent identities distinct from human users so actions can be traced to the software that took them. A shared app user makes that proof impossible.

### How do I manage every AI agent my company uses from one control panel?

**Keep a short roster of each agent, its current credential name, and the human who can revoke it, because no single vendor panel covers every tool a shop actually runs.** [Microsoft Agent 365](https://learn.microsoft.com/en-us/microsoft-agent-365/overview) can inventory agents that report into a Microsoft tenant, including some connected platforms. ChatGPT workspace agents, a local n8n agent, and a database login still need their own lines. The roster is how you see a sandbox key that should already be dead.

### Does Microsoft's Agent Map include ChatGPT workspace agents?

**No. Agent Map is a Microsoft 365 admin-center view of agents in your tenant, grouped by the platform they were built on.** [Microsoft's Agent Map documentation](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-map?view=o365-worldwide) lists clusters such as Copilot Studio, Agent Builder, SharePoint, Foundry, Bedrock, and Vertex AI. [ChatGPT workspace agents](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) are created and governed inside ChatGPT. Put those agents on your own roster, including which sandbox or live credential they hold.

### When does a no-code business agent need a developer?

**A no-code agent needs a developer when the job requires a named database login, fixture isolation, grant checks, or a revoke path the no-code tool cannot enforce.** Clicking together a CRM connection is fine for a first draft on a sandbox token. It's a stop sign when the only available card is the live production user. If you cannot create a separate test login, expire it, and prove the old secret fails, stop and get that split built before the agent sees real rows.

### What is an AI operations agent and how does it improve business efficiency?

**An AI operations agent handles repeating internal work such as order lookups, status briefs, and draft updates, which saves staff time when the login stays inside a narrow lane.** Efficiency shows up when the agent can answer "which fixture orders are stuck" without a person exporting a sheet. That gain disappears if the same agent holds a live production credential and a confused cleanup burns an afternoon of repair. Sandbox first, then a narrow live login, is what keeps the time savings real.

### Which model does the Agents SDK use when I forget to set one?

**If you leave the model unset, the OpenAI Agents SDK uses `gpt-5.6-luna` by default.** [The SDK models guide](https://openai.github.io/openai-agents-python/models/) says `RunConfig.model`, then `Agent.model`, then `OPENAI_DEFAULT_MODEL` win first, and the built-in default applies only when all three are empty. The [v0.20.0 release notes from August 11, 2026](https://github.com/openai/openai-agents-python/releases/tag/v0.20.0) record that default change. The model choice doesn't pick the database. The credential you attached still decides whether the run hits fixtures or live rows.

## Get the Weekly Sandbox Credential Notes

I send one email a week with one real agent setup, one credential habit, or one AI visibility breakdown from the work I run at Spurlock Studios LLC. If you want the next note on testing agents without handing them the live database, join the list.

You can sign up on the [contact page](/contact). New posts also go out on the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If this is the kind of operator note you want on Monday morning, the newsletter signup on that page is the door.
