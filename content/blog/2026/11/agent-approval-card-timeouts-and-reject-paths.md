---
title: "When Nobody Clicks: Timeouts and Reject Paths on Agent Approval Cards"
slug: "agent-approval-card-timeouts-and-reject-paths"
date: "2026-11-23"
lastModified: "2026-11-23"
author: "William Spurlock"
readingTime: 30
categories:
  - "AI Agents"
tags:
  - "agent approval card timeouts"
  - "reject paths"
  - "fail closed"
  - "Slack approval cards"
  - "Teams approval cards"
  - "human in the loop"
  - "AI agent oversight"
  - "dead letter"
featured: false
draft: false
excerpt: "When nobody clicks an agent approval card, the send stays held. Timeouts, rejects, and one escalate fail closed so silence never becomes a customer message."
coverImage: "/images/blog/agent-approval-card-timeouts-and-reject-paths.png"
coverImageAlt: "A blank cream card on a dark slate desk beside a brass hourglass and a closed metal stamp."
seoTitle: "Approval Card Timeouts and Rejects | William Spurlock"
seoDescription: "When nobody clicks a Slack or Teams approval card, the agent holds the send. Timeouts, reject paths, and one escalate keep silence from becoming a send."
seoKeywords:
  - "agent approval card timeouts"
  - "AI agent reject path"
  - "Slack card nobody clicks"
  - "Teams approval timeout"
  - "fail closed agent send"
  - "escalate approval card"
  - "dead letter expired approval"
  - "human in the loop timeout"
aioTargetQueries:
  - "What should an AI agent do when nobody clicks approve or reject on a Slack or Teams card?"
  - "What happens if the wait resumes and nobody actually approved?"
  - "Can I build an AI agent that uses my own documents and data as its knowledge base?"
  - "How do I build an AI agent that can browse the web for me?"
  - "What is CrewAI and how does it help businesses build AI agent teams?"
  - "Why does Abacus ChatLLM Basic stop after three agent tasks?"
  - "How do I build an AI agent that handles my customer onboarding?"
  - "How do AI agents make decisions without human input?"
  - "Where does Hermes Agent stage a skill write when write approval is on?"
  - "Can an AI agent replace a human employee for certain tasks?"
  - "How do I build an AI agent that can send emails and book meetings?"
contentCluster: "human-in-the-loop-agent-oversight"
pillarPost: false
parentPillar: "human-in-the-loop-approve-before-your-ai-agent-sends-anything"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "n8n"
  - "Slack"
  - "Microsoft Teams"
  - "Power Automate"
  - "OpenAI"
  - "Hermes Agent"
  - "CrewAI"
  - "Abacus.AI"
  - "NIST"
serviceTrack: "ai-agents"
---
# When Nobody Clicks: Timeouts and Reject Paths on Agent Approval Cards

When nobody clicks approve or reject on an agent approval card, the send stays held. A timeout, a reject, or one escalate can move the queue. None of those events is permission to email, text, or post as if a person said yes.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I run Spurlock Studios LLC as a solo operator, so the person who designs the setup is the person who answers when something breaks. The receipts behind this work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients.

The parent post, [human-in-the-loop: approve before your AI agent sends anything](/blog/human-in-the-loop-approve-before-your-ai-agent-sends-anything), is the blocking gate. The agent drafts, a named person clicks, and only then does Gmail, Slack, CRM, or SMS fire. This spoke starts after that card is already sitting in Slack or Teams. The job now is what the workflow does when the click never comes, when the click is no, and when the runner wakes up anyway.

If the agent already has a dedicated mailbox, keep that identity on the held draft. I covered why the From line matters in [give business AI agents a dedicated mailbox, not the shared inbox](/blog/dedicated-mailbox-for-business-ai-agents). A timeout on the wrong mailbox is still a mess. A timeout that auto-sends from the owner's personal inbox is worse.

## After the card is sent, silence is still a workflow event

A card with no click is an open wait. The customer hasn't seen the draft, the send tool hasn't run, and the runner still owes you a terminal state. Silence is a status you record. It's a weak stand-in for consent.

I still see owners treat an unread Slack card like a maybe. They leave the wait open overnight, come back to a resumed execution, and find a follow-up already in the thread. The card did its job. The path after the card did not.

That's the gap this post covers. The parent gate gets the card in front of a person. The timeout and reject paths decide what happens when that person never answers, or answers no.

[n8n's Chat node docs](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.chat) spell out the resume. Send and Wait for Response pauses the execution until a person answers. Limit Wait Time can also resume that execution after an interval or a wall-clock time, even if nobody clicked. The resume is a runner event. Your next step still has to decide whether a send is allowed.

[n8n's Wait node docs](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait) add a timezone trap. For time-based resumes, n8n uses server time. Workflow timezone settings don't change the Wait interval or the specified time. If you meant 4 hours of Eastern business time and the server is on UTC, the card can expire while the owner is still on a job.

### The clock that starts after the card lands

Start the clock when the card is actually delivered to the named approver. A card that sat in a failed post, a wrong channel, or a guest who can't open Teams never started a fair wait.

I keep the clocks I already set on the parent gate, then I get stricter about what happens when they fire. A one-to-one client email or Slack waits 4 hours during business hours, then holds. A quote, sequence, or SMS blast waits 24 hours with a named approver. After-hours cards don't start the wait until 8am local. Those numbers are operating rules I run. The product fact underneath them is simpler: every wait needs an end, and the end can't be a send.

| Clock choice | What it does | Fail if you skip it |
| --- | --- | --- |
| Start on delivery | The named person actually received the card | Waiting on a card that never posted |
| Business-hours window | The owner can see Slack before the wait dies | A 3am expiry that trained nobody |
| Hard end time | The runner wakes up and records expired | An execution that waits forever |
| After-hours hold | Overnight drafts wait for morning eyes | A Monday blast from a Sunday card |
| Server-time check | You know which clock n8n actually used | A 4-hour wait that expired in 1 hour of your local day |

### What the agent is allowed to do while it waits

While the card is open, the agent can sit still. It can also write an internal note that the packet is waiting. It can't call the send tool, enroll a CRM sequence, or book the meeting on the customer's calendar.

[n8n's human-in-the-loop for tools page](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools) is plain about the two clicks that exist. Approve runs the tool with the parameters the reviewer saw. Deny cancels the action, and the agent is told the tool was rejected. There's no third click called "waited long enough."

I put that same limit in the agent instructions. If the approval status is still pending, the agent reports held. If the owner asks whether it went out, the honest answer is no.

### Pending, expired, and canceled are different holds

Pending means the card is still live and a named person can still decide. Expired means the clock died and the send stayed off. Canceled means a person or an operator stopped the wait on purpose. Mixing those three into one "not approved" bucket is how a late click, a timeout, and a manual stop all get treated like the same event.

I keep them separate on the hold list because the next action is different. A pending card can still be approved. An expired card needs a fresh packet if the message still matters. A canceled card usually means someone already decided the send should die, even if the customer never heard about it.

- Pending: wait, remind once if you use reminders, and keep the send off.
- Expired: hold the draft, close the old card, wait for a person.
- Canceled: hold the draft, record who stopped it, and ignore a late click.
- Rejected: close the packet, rewrite only if the note asked for it.

If two systems disagree on the state, I trust the runner's terminal state over the leftover card. A Slack button that still looks live doesn't move an expired packet back to pending.

The owner-facing version of that rule is simple. If the hold list says expired, the send is off, even if Slack still shows the old buttons. If the hold list says pending, the named person can still click. I don't let a pretty card override the row.

## What should an AI agent do when nobody clicks approve or reject on a Slack or Teams card?

**Hold the send, mark the packet expired, and leave the draft where a person can release it later with a fresh card.** Escalate once only when a real reply-by window is still open. Never treat a silent card as a yes, and never let the agent hunt for a friendlier approver.

That's the whole timeout path. The rest of this section is how I keep Slack, Teams, and the runner from inventing a send after the clock dies.

On Slack, n8n's [Approvals docs](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.slack/approvals) say the workflow resumes as soon as someone responds, and the first decision stands. If nobody responds, the wait is still open until Limit Wait Time fires or you cancel the execution. I set that limit. An execution that waits forever is a stuck invoice.

On Teams, the same silence shows up in Power Automate. [Microsoft's Teams FAQ, updated August 17, 2026](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-faq), tells builders to set a timeout on Start and wait for an approval, in ISO 8601 form such as `P7D` for 7 days. [Power Automate limits, updated November 10, 2026](https://learn.microsoft.com/en-us/power-automate/limits-and-config), cap a flow run at 30 days, including pending approval steps. After 30 days, those pending steps time out. A 30-day default is a platform ceiling. It's a weak operating clock for a client email.

### Slack silence versus Teams silence

Slack and Teams both deliver a card. They fail in different ways when nobody clicks.

| Surface | What silence looks like | What I do next |
| --- | --- | --- |
| Slack approval card | Buttons still sitting there, workflow still waiting | Expire the wait, remove or ignore the stale card, hold the draft |
| Teams adaptive card | Card still visible, flow still pending | Time out the wait, post that the packet expired, hold the draft |
| Power Automate approval | Flow can wait, then fail after the long ceiling | Set a shorter timeout, then clean the leftover request |
| Email approval to a reviewer | Inbox item nobody opened | Same hold. Email silence is still silence |

[Power Automate known issues, updated April 30, 2026](https://learn.microsoft.com/en-us/power-automate/approvals-known-issues), add two leftovers I plan for. An approval flow can wait 28 days, and if that wait exceeds 28 days the flow fails. The approval can still sit in the action center with no flow waiting on it. The Teams card also doesn't auto-update if the person answered from email or the action center. A stale card is a UI leftover. The send decision lives in the runner.

### Timeout checklist before you leave the card overnight

- Limit Wait Time is on, with an interval or a wall time you actually meant.
- The timeout branch writes expired and stops. It doesn't share the send node with approve.
- The draft is still in the queue or in Drafts, with the same recipient and body.
- The named approver is one person, plus one backup if you already decided to escalate.
- After-hours cards wait until morning before the clock starts.
- The agent instructions say expired means no send tool.

If any one of those is missing, fix that line before you add another agent.

### A reminder still waits on the named person

A reminder can ping the same named person once. It can't approve the packet, and it can't start a send because the first card went quiet. I use one reminder on a time-sensitive one-to-one thread. I skip reminders on a blast, because a second ping to a group is how the wrong person clicks.

Keep the reminder on the same packet id. If the reminder posts a new draft with a new body, the approver is deciding a different message than the one still sitting in the wait. That's how a "nudge" becomes a second unreviewed send.

| After silence | Allowed | Not allowed |
| --- | --- | --- |
| One reminder to the named approver | Yes, on a live reply-by window | A reminder that auto-sends if ignored |
| Escalate once to a named backup | Yes, with the same packet | The agent picking whoever is online |
| Expire and hold | Yes, the default | Resume into Gmail, SMS, or CRM enroll |
| Customer-facing "still working on it" | Only if a person approved that note | An automatic apology that leaks the delay |

## A reject click stops the send and starts a different path

A reject is a finished decision. The send doesn't run, the packet stays closed, and the agent doesn't get to reinterpret no as "try a softer subject line" unless a person asked for a rewrite.

I treat reject as cheaper than a bad send. The owner spent twenty seconds. The customer never saw the wrong date, the wrong name, or the promise nobody owns.

n8n's tool-review docs match that split. Deny cancels the action. The AI is informed of the rejection. That notice is for the agent, so it can tell the internal thread the packet died. It's a weak excuse to call the send tool "just this once."

On n8n Chat approvals, [the Chat node docs](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.chat) say a typed reply is treated as disapproval with a custom message when free text is allowed. I like that default. A person who types "wrong job site" has said no. The workflow should store that note and stop.

Approve Only is the other trap. Those same Chat docs let you show a single approval button with no disapprove button. A card with no reject path trains people to wait the clock out or click yes to clear the badge. I keep both buttons on any send that can leave the building.

### Hard no versus a rewrite note

Not every reject is the same job. A hard no means this packet should never go out. A rewrite note means the idea can live, and the next packet has to come back as a new card.

| Reject kind | What the human meant | What the workflow does |
| --- | --- | --- |
| Hard no | Wrong person, wrong promise, or skip this send | Close the packet. No rewrite unless a person asks later |
| Rewrite note | Fix the date, the name, or the tone | One new draft, one new card, old packet stays rejected |
| Reject-recommended | The agent already flagged a missing source | Human confirms the hold. Agent doesn't self-approve |
| Accidental click | Person hit the wrong button | First decision stands on Slack. Issue a new packet if they still want the send |

I allow one rewrite loop. Five Slack debates over a comma train people to click Approve so the badge dies. If the second card is still wrong, reject it and write the note yourself.

### What the agent hears after a deny

The agent should hear a closed status and a reason. It should not hear "keep trying until someone says yes."

I give it four allowed moves after a reject:

1. Write the reject row with packet id, reason, and who clicked.
2. Tell the internal thread the send did not happen.
3. Draft a replacement only if the reject note includes rewrite instructions.
4. Stop.

Anything else is the agent shopping for a yes. That includes sending a shorter version, DMing the customer from another tool, or asking a second person without an escalate rule.

### Keep the customer thread quiet after a reject

A reject is internal. The customer never saw the draft, so they don't need a "sorry, we held that" note unless a person decides the thread already promised a reply.

I keep the customer thread quiet after a reject. If the lead is waiting on a time window, the owner writes the real answer. An automatic hold notice tells the customer an agent was involved and that nobody finished the job. That's a worse first impression than a short human reply an hour later.

The same rule covers expiry. A timeout is a queue event. The draft stays inside until a person releases a fresh card or writes the message by hand.

## Escalate once, to a named person, with the original packet

Escalate is a new card to a second named person. The clock resets once. The original packet stays attached, with who missed it and why the second person is seeing it.

I use escalate when the thread has a real reply-by window and the first approver is on a job. I skip it for a quote, a sequence, or anything that can wait until morning. A blast doesn't get safer because three people might click.

The parent gate already set the rule I still run: escalate is a new card. The agent doesn't pick a new approver to find someone who will say yes. I name the backup before the first card goes out.

### Who may receive the second card

The second person needs authority to release that send. A random channel member who happens to be online doesn't have that authority.

n8n's Slack Approvals docs say an empty approver list lets anyone who can see the message respond. In a channel, that's every member. I fill the list. Anyone else who clicks gets a private notice, and the workflow keeps waiting. That wait is correct. A curious click is a weak substitute for the named backup.

| Escalate rule | Why I keep it | What breaks without it |
| --- | --- | --- |
| One backup, named in advance | The second card has an owner | The agent DMs whoever is green in Slack |
| Same packet, plus why it moved | The backup sees the original risk | A rewritten draft nobody compared |
| Clock resets once | The backup gets a fair window | A chain of 20-minute hops until someone taps yes |
| No group escalate on a blast | One person still owns the list | First click in `#general` releases 400 emails |
| Expire after the second wait | Silence still holds | Escalate becomes a slow auto-send |

### What the second card must show

The backup should see the same recipient, channel, body, and risk as the first card. They should also see that this is an escalate, who was first, and how much time is left.

If the second card hides the CC line or the SMS body, the backup will click to clear the badge. That's the same rubber-stamp problem as a vague first card. I keep the packet identical so the only new facts are the escalate reason and the new expiry.

### If the backup also goes silent

The second wait ends the same way as the first. Expire, hold, and stop. I don't add a third person, a group channel, or a "send if still unanswered" branch. Two silent cards mean the message can wait until a person is actually at the desk.

If the reply-by window already closed while the two cards sat there, the held draft is stale. Rewrite it. Don't escalate a third time to rescue a Tuesday slot on Wednesday morning.

I also don't let the backup edit the packet in the card and approve the edit in the same click unless the runner stores that edited body as a new packet. An edited approve with no stored body is how the customer gets a sentence nobody logged.

If the backup wants a rewrite, that's a reject with a note, then a fresh card. Mixing edit, approve, and escalate on one click is how the log loses the actual body that went out.

## What happens if the wait resumes and nobody actually approved?

**The execution can wake up, and the send still stays off unless a named person approved.** A timeout resume, a cancel, or a runner restart is movement in the workflow. Treat every one of those as no send until the approval record says yes.

This is the failure I check first on a live stack. The wait node did what the product docs said. Limit Wait Time resumed the run. The next node was still the send. That graph turns a clock into a delayed blast.

n8n's Chat docs say Limit Wait Time resumes execution after the interval or wall time. They don't say that resume equals approval. Power Automate's 30-day run ceiling times out pending steps. That timeout is also a resume or a fail, depending on how the flow was built. Your branch after the wait is the actual control.

### A timeout resume still needs a yes

I split the resume into named outcomes before any send tool can run.

| Resume reason | Approval record | Send allowed |
| --- | --- | --- |
| Named person clicked approve | approved, with responder id | Yes |
| Named person clicked reject or typed a no | rejected | No |
| Limit Wait Time fired | expired | No |
| Execution canceled | canceled | No |
| Unauthorized person clicked | still pending | No |
| Second card approved after escalate | approved, with backup id | Yes |

If the IF after the wait only checks whether the node finished, the timeout path and the approve path look the same. I check the decision field. Empty, expired, rejected, and canceled all hold.

A missing decision field is also a hold. Some resumes come back with a timestamp and no `approved` value. I treat that as incomplete, not as a quiet yes. The send tool stays behind a check that the decision is exactly approved and the responder id is present.

### Channel mismatch and abandoned waits

A resumed wait can also lie about the card the human still sees. Power Automate's known-issues page says a Teams card stays stale if the person answered from email or the action center. The flow moved. The card did not. I trust the flow status and the approval record. I treat the leftover card as something to clean up.

The same page says a flow that waits past 28 days fails, while the approval can remain in the action center. That leftover request is an abandoned wait. A person can still click it later, after the runner already gave up. I delete or close those leftovers on the Monday review so a late click can't surprise a flow that is no longer listening.

### Runner errors are holds too

A wait can also die because Slack never called back, the signing check failed, or the Teams connection posted as the wrong account. Those are errors. They're still holds. I don't retry the send because the card failed to deliver.

n8n's Slack Approvals docs say a missing or wrong Signature Secret makes the buttons render while clicks do nothing, and the workflow keeps waiting. From the owner's chair that looks like silence. From the runner's chair it's a broken callback. The timeout still has to fire, and the send still has to stay off. Then you fix the credential. You don't "just send it this once" because the buttons were dead.

## Late clicks, stale buttons, and the first decision that already stands

A late click is a new event on an old card. If the wait already expired, that click can't reopen the send. If the first decision already landed, a second click can't flip it.

n8n's Slack Approvals docs say the first decision stands. After Decision can show the outcome and remove the buttons, remove the buttons only, or leave the message unchanged. I remove the buttons. A live Approve button on a finished packet is how a second person "helps" an hour later.

Link-button mode is messier. Those docs say the buttons stay clickable, later clicks show a no-action-required page, and the first decision still stands. The first click already decided. The leftover button is clutter. I still prefer the in-Slack approval buttons, with Capture Who Responded on, so the record names the person.

### Slack first-click rule

On Slack, I want one named responder and one recorded decision. Later clicks should do nothing useful.

- Restrict Who Can Approve is filled with the named person, plus the backup only on the escalate card.
- After Decision removes the buttons.
- The audit row stores responder id, time, and approved or rejected.
- A click after expiry writes a late-click note and still keeps the send off.
- An unauthorized click leaves the wait open and doesn't count as a decision.

If the approver list is empty, anyone in the channel can decide. That's a group chat with a send button. I don't run client email that way.

### Teams cards that stay clickable after the flow moved on

Teams has the extra stale-card problem. The person may have answered in email. The channel card can still look open. A teammate can tap it and think they are helping.

I post a short expiry line when the wait dies, even if the original card can't update itself. The line says the packet expired and the send didn't run. Then I close or ignore the old card. The customer-facing send still waits on a fresh approval if someone wants to release it later.

## Fail closed when the clock, the channel, or the runner disagrees

Fail closed means any disagreement ends in a hold. If Slack says approved and the runner has no responder id, hold. If Teams timed out and the card still shows buttons, hold. If the agent says the customer is waiting, hold.

[OpenAI's practical guide to building agents, January 15, 2026](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), tells teams to pause or escalate on high-risk actions such as canceling orders, authorizing large refunds, or making payments. It also says to hand off after retry limits. I apply that same handoff to a silent card. The agent already used its turn. The next move belongs to a person, or to a hold.

[NIST AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf), published January 26, 2023, asks organizations to document human oversight and assign roles for human-AI setups. A timeout path with no named owner fails that test even if the model wrote a careful draft.

### Fail-closed checks I run on a live wait

- Approve is the only path that can reach the send tool.
- Reject, expire, cancel, and error all write a hold row with an empty send id.
- The agent can't mint a new approval id to skip the card.
- A volume spike fails closed and pages a person with a count.
- A missing responder id on an "approved" resume holds the send.
- A restarted execution can't reuse yesterday's yes on today's packet.

If a no-code agent stopped after it worked last week, check the wait and the plan meter before you rewrite the prompt. I walked that repair list in [where no-code agents break, and how owners fix them without developers](/blog/where-no-code-agents-break-and-how-owners-fix-them-without-developers). A card that expired is a successful hold. A card that expired and then sent is a broken branch.

### What fail closed looks like on Monday morning

The owner should be able to open one list and see every packet that died without a send. Expired, rejected, canceled, and late-click all belong there. Approved packets belong on a different list, with the send receipt.

I also check production posture after a messy weekend. Retries, rate limits, and node errors are a separate ship list, which I already covered in [how to deploy an AI agent to production without breaking everything](/blog/how-to-deploy-an-ai-agent-to-production-without-breaking-everything). This Monday check is only the cards. If a retry loop re-posted the same approval card three times, that's a production bug sitting on top of a timeout bug.

## The Monday review for expired and rejected cards

Monday is when silent cards become visible. I spend ten minutes on the hold list before I let any agent draft a new outbound batch.

The review is boring on purpose. I want to see which packets expired, which were rejected, which escalated, and which late clicks tried to revive a dead wait. Then I decide, as a person, whether any held draft still deserves a fresh card.

### Count the expired rows

Start with counts from the hold list, not from memory. Count approved, rejected, expired, escalated, and late clicks. Every hold row should have an empty send id. If a hold row has a send id, fail closed already broke.

| Monday count | Healthy pattern | Sick pattern |
| --- | --- | --- |
| Expired | A few, clustered on a day the owner was on site | Most cards expire because the clock is too short or the channel is wrong |
| Rejected | Rare, with a reason | Random rejects on tone, name, or missing source |
| Escalated | Rare, tied to a real reply-by window | Escalate on every timeout |
| Late click | Zero sends after expiry | A late click still released the email |
| Send id on a hold | Empty | Any value means fail closed broke |

If expired cards pile up, lengthen the business-hours window or move the card to the person who actually reads Slack. Don't "fix" it by sending on timeout.

### Release a held draft with a fresh card

A held draft can still go out. It goes out as a new packet, with a new card, after a person reads it again. Yesterday's expiry isn't a standing yes.

I check three things before I release it. The customer still needs the message. The facts are still true. The recipient is still right. If the install window already passed, I rewrite. I don't send a stale Tuesday offer on Wednesday afternoon because the card finally got attention.

Rejects with a rewrite note get the same treatment. One new draft, one new card. The old reject row stays closed so the log still shows why the first packet died.

### What I write on the hold row

The hold row is how you prove the send never happened. I want the packet, the terminal state, the clock, and an empty send id on one line a person can pull without opening Slack history.

| Field | Why it's on the hold row |
| --- | --- |
| Packet id | Ties the card, the draft, and the later fresh card together |
| Terminal state | expired, rejected, canceled, or late-click-ignored |
| Named approver | Who was supposed to decide |
| Responder, if any | Who actually clicked, including an unauthorized click |
| Clock start and end | Shows whether the wait used business hours and server time |
| Send id | Empty on every hold. A value here is a failed gate |

If you can't pull that row in a minute, you can't answer a customer who asks why they never got the Tuesday window. The card screenshot in someone's camera roll is a weak substitute.

I keep approved rows on a separate list so Monday review doesn't mix a clean send with a hold. The hold list is the one that tells you whether silence stayed silent.

## Frequently Asked Questions

### Can I build an AI agent that uses my own documents and data as its knowledge base?

**Yes. An agent can retrieve your docs and records, and a send still waits on a person after that retrieve.** A knowledge base makes the draft better. It doesn't approve the card. If nobody clicks, the timeout path still holds the email, even when every claim in the draft came from your own files.

### How do I build an AI agent that can browse the web for me?

**Give it a browse or search tool for reading, and keep send tools off until a named person approves the card.** Browsing is a read. Emailing a customer about what it found is a write. If the approval card sits unanswered, the browse result stays internal and the timeout holds the outbound message.

### What is CrewAI and how does it help businesses build AI agent teams?

**CrewAI is an open-source Python framework that splits agent teams into Crews for role-based work and Flows for state, branching, and control.** The [CrewAI introduction](https://docs.crewai.com/introduction) says a Flow manages the process and a Crew does a delegated task. A team of agents still needs a human card on outbound sends, plus a timeout that holds when nobody clicks.

### Why does Abacus ChatLLM Basic stop after three agent tasks?

**Basic stops because the plan meters limited-complexity Abacus AI Agent tasks, and a filled meter is a billing fact.** The [Abacus billing FAQ](https://abacus.ai/help/chatllm-ai-super-assistant/faqs/billing) currently lists Basic at $10 per user per month, 20K credits, and 4 limited-complexity agent tasks. Older notes on this site recorded 3. Either way, a plan stop is a weak reason to skip the approval card on the tasks that still run.

### How do I build an AI agent that handles my customer onboarding?

**Let the agent draft the welcome email, the checklist, and the meeting ask, then hold every customer-facing send on an approval card with a timeout.** Onboarding is where a wrong name or a wrong start date lands in a new client's inbox. If nobody clicks, expire the card and keep the draft. A silent card is a weak welcome.

### How do AI agents make decisions without human input?

**Agents can decide reads, drafts, and internal ranking on their own, and high-risk writes still wait for a person.** [OpenAI's January 15, 2026 agent guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) says to escalate after retry limits and to keep human oversight on sensitive, irreversible actions. A timeout with no click is one of those waits. The agent doesn't get to decide that silence means send.

### Where does Hermes Agent stage a skill write when write approval is on?

**Staged skill writes sit under `~/.hermes/pending/skills/` and survive a restart.** The [Hermes skills docs](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) say `skills.write_approval` defaults to false, and true stages every skill write for `/skills pending`, `/skills diff`, `/skills approve`, or `/skills reject`. A reject drops the staged write. Leaving it pending is a hold.

### Can an AI agent replace a human employee for certain tasks?

**An agent can take repeating draft and retrieve work, and a person still owns the send, the reject, and the timeout.** Replacing the click is how a silent card becomes a customer email. I keep people on the decisions that leave the building. The agent can prep the packet and wait.

### How do I build an AI agent that can send emails and book meetings?

**Let it draft the email and propose the slot, then require a named approve before Gmail or the calendar invite goes out.** If nobody clicks, the timeout holds both the send and the booking. A reject closes the packet. Booking a customer without that click is the same class of write as sending the email.

## Get the Weekly Approval-Card Notes

I send one email a week with one real operator pattern from the work I run at Spurlock Studios LLC. If you want the next note on holding a send when nobody clicks the card, join the list.

You can sign up on the [contact page](/contact). New posts also go out on the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If this is the kind of Monday check you want in your inbox, the newsletter signup on that page is the door.
