---
title: "Give Business AI Agents a Dedicated Mailbox, Not the Shared Inbox"
slug: "dedicated-mailbox-for-business-ai-agents"
date: "2026-11-09"
lastModified: "2026-11-09"
author: "William Spurlock"
readingTime: 41
categories:
  - "AI Agents"
tags:
  - "dedicated agent mailbox"
  - "shared inbox"
  - "AI agent email"
  - "blast radius"
  - "agent identity"
  - "business AI agents"
  - "Google Workspace"
  - "Microsoft 365"
featured: false
draft: false
excerpt: "Give a business AI agent its own mailbox so a bad read or a bad send stays on one address, instead of hitting every thread in the shared company inbox."
coverImage: "/images/blog/dedicated-mailbox-for-business-ai-agents.png"
coverImageAlt: "A single brushed-metal mailbox on a dark slate desk, with a wall of shared mail slots fading out of focus behind it."
seoTitle: "Dedicated Agent Mailbox vs Inbox | William Spurlock"
seoDescription: "Give business AI agents a dedicated mailbox, not the shared inbox. Limit blast radius, keep hello@ for people, and route agent mail through one address."
seoKeywords:
  - "dedicated mailbox for business AI agents"
  - "AI agent shared inbox"
  - "why AI agents need their own email"
  - "agent mailbox blast radius"
  - "business AI agent email identity"
  - "shared company inbox AI agent"
  - "Google Workspace agent mailbox"
  - "Microsoft 365 shared mailbox agent"
aioTargetQueries:
  - "Why should a business AI agent use a dedicated mailbox instead of a shared company inbox?"
  - "Can an AI agent manage my entire email inbox?"
  - "What happens if I never publish a Zapier Agent?"
  - "Do action constraints hide a forbidden email from a workspace agent?"
  - "How do I build an AI agent that handles my customer onboarding?"
contentCluster: "human-in-the-loop-agent-oversight"
pillarPost: false
parentPillar: "human-in-the-loop-approve-before-your-ai-agent-sends-anything"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Google Workspace"
  - "Microsoft 365"
  - "Gmail"
  - "OWASP"
  - "OpenAI"
  - "ChatGPT"
  - "Zapier"
  - "Hermes Agent"
  - "NIST"
serviceTrack: "ai-agents"
---
# Give Business AI Agents a Dedicated Mailbox, Not the Shared Inbox

Give a business AI agent a dedicated mailbox, not the shared company inbox. A dedicated mailbox keeps the agent's reads and sends on one address, so a bad draft, a poisoned inbound message, or a mistaken reply stays inside that lane instead of touching every customer thread sitting in hello@ or support@.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I run the studio as a solo operator, so the person who designs the mailbox split is the person who answers when a send goes to the wrong place. The receipts behind this setup are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients.

The approve-before-send gate still matters, and I already covered that in [human-in-the-loop: approve before your AI agent sends anything](/blog/human-in-the-loop-approve-before-your-ai-agent-sends-anything). This post is the mailbox choice that sits under that gate. Even a careful human click still sends from whatever identity the agent is holding, and if that identity is the shared company inbox, the blast radius is the whole company mail.

If you are still mapping what an agent is versus a fixed workflow, start with [what an AI agent means for a business owner](/blog/what-is-an-ai-agent-a-business-owner-s-guide-to-autonomous-ai). Then come back here and give that agent its own address.

The mailbox choice is the part most owners skip because the shared inbox already exists. hello@ is sitting there. support@ already has the customer threads. Connecting the agent to that pile feels like the shortest path to a working demo. It's also how one confused reply, one forwarded invoice, or one poisoned inbound message gets the same reach as your whole public mail.

I want the agent to have a real job. I don't want that job to inherit every thread the company has ever received. Those are two different decisions, and the mailbox is where the second one gets made.

## The Shared Inbox Was Built for a Human Team

A shared company inbox exists so several people can work the same public address. Microsoft's [shared mailbox documentation, last updated March 13, 2026](https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes?view=o365-worldwide), says to use a shared mailbox when multiple people need the same mailbox, including company information addresses, support addresses, and reception desks. That design is right for a human team. An agent needs its own mailbox.

The same Microsoft page says a shared mailbox is not intended for direct sign-in, and that you should always block sign-in for the shared mailbox account. An agent that needs a real login, a token, or an app password is already fighting the product. People open the shared mailbox from their own licensed accounts. The agent should open its own mailbox the same way a new hire would: one identity, one inbox, one sent folder.

Google draws a similar line. [Google Workspace Help on mail delegation](https://knowledge.workspace.google.com/admin/users/delegate-a-users-email-address) says delegates can read, send, and delete messages for the delegated account, and that in Gmail a delegated account and a shared inbox are the same thing. Handing an agent that kind of access to sales@ or support@ means the agent can see, send, and delete the same mail your team lives in.

Google also says an alias is not a Google Account, and aliases do not support delegates. That matters because owners often try to "just add agents@ as an alias" on the founder's mailbox. An alias dumps the mail into a person's inbox. It doesn't create a separate mailbox the agent can own, audit, or shut off.

[Google's Cloud Acceptable Use Policy, last modified October 12, 2026](https://workspace.google.com/terms/use_policy/), also tells Workspace customers not to grant multiple individuals access to an individual End User Account except through the delegation features Google provides. Sharing the hello@ password with a bot is the messy version of that mistake. A dedicated agent user, or a clearly scoped connection to a mailbox that exists only for the agent, keeps the public team address out of the model's hands.

| Mailbox type | Who it is for | What the agent should do with it |
| --- | --- | --- |
| Shared company inbox (hello@, support@, info@) | People on the team | Leave it with people. Do not connect the agent as a full member. |
| Owner or staff personal mailbox | One human | Never give this to an agent. Password resets and private threads live here. |
| Dedicated agent mailbox (agents@, onboarding-agent@) | One agent, one job | This is the only inbox the agent reads and the only From address it uses. |
| Alias that lands in a person's inbox | Routing convenience | Fine for humans. An alias is not a separate mailbox the agent can own. |

The public address can still exist. Customers can keep writing to support@. The team can keep answering from support@. The agent works a different address, and mail only crosses that line when a person decides it should.

### Why the Public Address Feels Like the Easy Choice

Owners reach for the shared inbox because that is where the work already is. The leads are there. The complaints are there. The onboarding replies are there. Connecting the agent to the pile feels faster than creating a new user.

That shortcut is how the agent inherits years of history, vendor invoices, internal CCs, and every half-finished thread the team forgot to close. The first week looks productive. The second week, a customer replies to a message the agent sent as the company, and nobody can tell whether a person or the model wrote it.

I keep the public address as the human front door. The agent gets a side door with its own name on it. Customers who need a person still write to the address they already know. The agent only sees the mail you choose to put in front of it.

There's a second reason the shared inbox feels easy: the agent can "see everything," so the demo never stalls on a missing thread. That's the same reason it fails later. Seeing everything is useful for a person who already knows which threads are private. It's a liability for a model that treats every opened message as more context.

Microsoft's shared mailbox page also notes a 25-user cap and says too many people in the mailbox at once can cause connection failures or duplicated messages. An agent that polls mail all day is another concurrent user on a mailbox that was sized for a small human team. Put the polling on the agent mailbox, and leave support@ for the people who actually answer it.

If you already connected the agent to the shared inbox, you don't have to rip the public address out of the business. You have to take the agent off that address. The team can keep working support@ on Monday morning while the agent moves to its own user.

## Why Should a Business AI Agent Use a Dedicated Mailbox Instead of a Shared Company Inbox?

**A dedicated mailbox shrinks blast radius: the agent can only read and send from one address, so a bad read or a bad send cannot spill across the shared company inbox.** The shared inbox holds every customer, vendor, and internal thread the team already trusts. The agent mailbox holds only the mail that belongs to that one job.

Blast radius is the useful word here. [OWASP's Top 10 for LLM Applications 2026, published August 4, 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/), keeps prompt injection at number one and tells builders to limit blast radius with least privilege, sandboxing, and rate limits. On email, the practical version of that advice is simple. Put the agent on a mailbox whose worst day is small.

If the agent sits on support@, a poisoned inbound message can ask it to search the rest of that inbox, quote a private thread, or reply as the company. If the agent sits on onboarding-agent@, the same poisoned message can only see what landed in that one mailbox. The model can still be fooled. The damage stays inside a box you can empty, rotate, and shut off without taking the company's public mail down with it.

Identity is the other half. Customers, vendors, and your own staff should be able to tell when mail came from the agent lane. A dedicated From address does that. A send that looks exactly like support@ hides the agent inside the team's voice, and that is how a wrong promise becomes a company promise.

| Question | Shared company inbox | Dedicated agent mailbox |
| --- | --- | --- |
| What can the agent read? | Years of customer, vendor, and internal mail | Only mail that arrived at the agent address, plus what you forwarded on purpose |
| What name does the customer see? | The same name the human team uses | A clear agent or program address |
| What happens after a bad send? | The company inbox, reputation, and thread history all take the hit | You shut off one mailbox and keep hello@ running |
| Who owns the sent folder? | Mixed human and agent mail | One agent, one sent folder, one audit trail |
| How do you turn it off? | You rip the agent out of the team's daily inbox | You disable one user or one connection |

[NIST AI RMF 1.0, published January 26, 2023](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf), asks organizations to define and differentiate human roles when AI systems are in the loop. A dedicated mailbox is one of the cleanest ways to do that on email. The human team keeps the shared inbox. The agent keeps its own. The roles stay visible in the From line.

The worst day is the test I actually use. Ask what happens if the agent replies to the wrong person, quotes the wrong thread, or follows an instruction hidden in an inbound message. On a dedicated mailbox, you disable one user, rotate one app password, and keep hello@ answering customers. On the shared inbox, the same incident sits in the company's public mail, mixed with human replies, and you cannot shut the agent off without also disrupting the team.

Reputation follows the From line. Mailbox providers and customers both watch how an address behaves. If the agent sends a burst of awkward follow-ups as support@, that damage lands on the same address your team uses for real customer work. A dedicated From address keeps a bad week from staining the public inbox.

Cost is not the reason to skip this. A licensed user mailbox is a real line item on Google Workspace or Microsoft 365. It's still cheaper than mixing agent mistakes into the address your customers already trust. If the budget only covers one extra seat, spend it on the agent mailbox before you spend it on a second model.

### Blast Radius on Read, Send, and Delete

Read blast radius is the mail the agent can open. Send blast radius is the mail the agent can put in front of a customer. Delete blast radius is the history the agent can erase. A shared inbox gives the agent all three across the company's public mail. A dedicated mailbox gives the agent all three only inside its own lane.

Google's delegation page is blunt about the read and delete side: delegates can read, send, and delete messages. Microsoft's shared mailbox page is blunt about deletion too: you cannot prevent users from deleting messages in a shared mailbox. If the agent is treated like another member of that mailbox, a confused cleanup pass can drop a thread your team still needed.

Keep delete power off the shared inbox entirely. If the agent needs to file or archive, let it do that inside its own mailbox, where a mistake is annoying instead of expensive.

Read, send, and delete also fail on different clocks. A bad read can leak a thread into a draft the customer never sees, until someone pastes that draft into a reply. A bad send is visible the moment it leaves. A bad delete can hide the evidence of both. The shared inbox lets all three happen in the same place your team looks for the truth. The dedicated mailbox keeps the evidence in one folder you can open on Friday without digging through human mail.

## What the Agent Can Read Is the Blast Radius

The mailbox you connect is the search index the agent actually has. If that mailbox is the shared company inbox, every later instruction to "look up the last order" or "find the original complaint" runs across mail the agent never needed. The model doesn't have a separate sense of public mail and private mail. It has whatever the connection can open.

[OWASP LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) lists an email-assistant scenario tied to CVE-2024-5184, where a malicious prompt in an email assistant can reach sensitive information and manipulate email content. The 2026 edition goes further: once the model's output drives tools such as email, the blast radius extends from the chat surface to whatever those tools can reach. Connecting the shared inbox is how you hand those tools the whole pile.

Inbound mail is untrusted. Anyone can write to a public address. Anyone can write to an agent address too. The difference is what else sits in the same mailbox when that message arrives. A shared inbox puts the attack next to invoices, HR threads, and customer history. A dedicated mailbox puts the attack next to the agent's own working mail.

That's also why I don't treat "the agent only replies to support tickets" as a mailbox plan. Instructions live in the prompt. The mailbox lives in the connection. A prompt can ask the agent to stay on ticket mail. The connection still decides whether payroll mail is one search away.

I wrote about the data side of this in [keeping customer data safe when agents touch your CRM and inbox](/blog/keeping-customer-data-safe-when-agents-touch-your-crm-and-inbox). That post is about what you copy into the model after access already exists. This post is about which mailbox the agent is allowed to open in the first place. Give it less mail, and every later redaction job gets smaller.

Search is the quiet leak. Owners picture the agent opening one new message. In practice the agent searches. "Find the last invoice." "Find the original complaint." "Find anything from this customer." If the connected mailbox is support@, those searches run across years of mail, including threads the current job never named. A dedicated mailbox makes the same search land only on mail that belongs to the agent lane.

Attachments ride along with that search. A shared inbox holds signed contracts, ID photos, and spreadsheets the bookkeeper mailed in. Once the agent can open the mailbox, those files are in reach even if the prompt never mentioned them. Keep the agent mailbox boring on purpose. Receipts, onboarding forms, and the drafts for one job are enough.

Internal CCs are the other quiet leak. Staff copy support@ on threads they never meant a model to read. If the agent is a member of that mailbox, those CCs become training-shaped context for the next reply. Forwarding a chosen thread avoids that, because the CC never left the team inbox.

### Forwarding Is Not the Same as Membership

You can still get selected mail from the shared inbox to the agent without making the agent a member of that inbox. A person, or a simple rule you control, can forward one thread, one label, or one onboarding form receipt to the agent address. The agent reads the copy. The original stays in the team mailbox.

That split matters when a customer writes to support@ with a billing fight. The team keeps the original. If the agent should draft a first reply, it drafts from its own mailbox against the forwarded copy, and a person still decides whether anything goes back out as the company. The agent never needed Full Access to support@ to do that job.

Forwarding also leaves a trail. You can see what the agent was shown. Membership in the shared inbox doesn't give you that trail, because the agent could have opened anything.

| Path | Agent sees | Team inbox stays |
| --- | --- | --- |
| Agent added to support@ | The whole shared mailbox | Mixed with agent reads, sends, and deletes |
| Owner connects personal Gmail | Personal mail, resets, and customer mail | The owner's private mailbox is now in play |
| Rule forwards one label to agents@ | Only the forwarded copies | Originals stay with the team |
| Customer writes the agent address directly | Only mail sent to that address | Public inbox never opens for the agent |

Use the last two rows. The first two rows are how a small agent job turns into a company-wide mail incident.

A forward rule should be named and short. "Onboarding form receipts go to onboarding-agent@" is a rule a person can audit. "Forward anything that looks important" is how the agent mailbox slowly becomes a second copy of the company inbox. If the forward list grows past one job, split the job. Do not widen the mailbox.

Keep a copy of the original in the team inbox even after the forward. The agent works the copy. The team still owns the customer relationship on the public address. That split is what lets you shut the agent off on a Friday without losing the thread.

## Stand Up the Agent Mailbox Without Handing Over hello@

Create a real mailbox for the agent. Do not start with an alias, a shared password, or a delegate seat on the owner's account. [Hermes Agent's guide to giving an agent its own email address](https://hermesagent.com/docs/guides/agent-email-address) says to create a fresh mailbox and never hand the agent your personal inbox. The same guide says an app password for a dedicated mailbox is a small blast radius, and your personal account's credentials are not.

On Google Workspace, that means a licensed user with Gmail turned on, named for the job. Onboarding-agent@yourdomain.com is clearer than a cute bot name nobody on the team recognizes. On Microsoft 365, that means a user mailbox for the agent, not the shared support mailbox the team already uses. Microsoft's shared mailbox page is written for people who send as Contoso Support. The agent is not Contoso Support.

Keep the agent's address off password resets, banking, and account recovery. The Hermes safety notes say that plainly, and it is the right rule even if you never run Hermes. If a vendor reset lands in the agent mailbox, a confused agent can click it. If that reset belongs to the owner's login, the blast radius just jumped from one bot to the whole company.

Give the mailbox a display name that tells the truth. "Onboarding Desk" is fine if a person still reviews outbound mail. Hiding the agent behind the owner's personal name is how a customer thinks they have a relationship with someone who never saw the thread.

Turn on the mailbox like a real user. Sign in once if the provider requires first login. Confirm the agent can receive a test message you send from your own address. Confirm a message that exists only in support@ does not show up. That second check is the one people skip, and it is the check that proves the connection is actually dedicated.

Store the agent credentials apart from the owner's login. An app password for the agent mailbox can be rotated without locking the founder out of Gmail. If the agent and the owner share a password, every rotation becomes a company outage, and every leak becomes an owner-account leak.

### A Setup Checklist Before the Agent Opens Mail

Run this list before you connect any agent to email. If a line fails, fix that line before you write a prompt.

1. The agent has its own mailbox, not a shared password on hello@.
2. The agent's From address is that mailbox, not the owner's personal address.
3. The shared company inbox stays with people.
4. Password reset, banking, and recovery mail do not land in the agent mailbox.
5. The agent connection can be shut off without locking the team out of support@.
6. Forwarding into the agent mailbox is a short, named list, not "everything in the company."
7. Sent mail from the agent is searchable in one folder you can audit on Friday.
8. A person on the team knows which address customers should use when they want a human.

OpenAI's [ChatGPT workspace agents help page](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) makes a related point on connections: if you use an agent-owned account, use a service account when possible, and do not use a personal account unless you understand the risks. The mailbox version of that advice is the same. Do not hang the agent off the founder's Gmail because it was already signed in.

### What Stays in the Human Inbox

Leave these in the shared or personal human mailboxes:

- Anything a customer sent to the public address expecting a person
- Vendor contracts, invoices, and legal notices
- Staff mail, HR mail, and owner mail
- Password resets and security alerts
- Threads that already have a human owner

The agent can still help with some of that work. It helps from copies and from its own drafts, not by sitting inside the mailbox where those threads live.

Write the split down where the team can see it. One line for the public address. One line for the agent address. One line for who a customer should email when they want a person. If that note does not exist, someone will reconnect the agent to support@ the next time a demo needs "more context."

A shared calendar is not a reason to share the mailbox. Free-busy can be shared without handing over mail. Keep those as separate decisions. The agent can know when a person is free without being able to read that person's inbox.

## Can an AI Agent Manage My Entire Email Inbox?

**No. An AI agent should not manage your entire email inbox, because that inbox mixes customer mail, staff mail, vendor mail, and account recovery in one blast radius.** Give the agent one job and one mailbox. Let people keep the rest.

"Manage my entire inbox" usually means the owner wants the morning pile gone. The pile is real. The fix is still a narrow lane: newsletters and receipts in one place, onboarding mail in another, and the owner's actual inbox left alone. An agent that triages everything will eventually reply to the wrong class of mail, because everything looks like a task once it is sitting in the same folder.

The Hermes email guide treats the agent mailbox as a place for newsletters, receipts, booking confirmations, and outbound mail the agent drafts for review. That's a useful picture. It's a filing and drafting lane. It isn't a replacement for the company's public inbox, and it isn't a license to vacuum the owner's Gmail.

If you want help on inbound leads, keep that work on a defined address and a defined next step. The agent can watch the lead lane. It should not also watch the owner's personal mail, the bookkeeper's mail, and support@ in the same connection.

The morning pile is usually four piles wearing one coat. Newsletters. Receipts. Customer mail. Staff mail. An agent can file the first two from its own mailbox if those messages are forwarded or sent there. Customer mail still needs a person when the reply is a promise. Staff mail should never enter the agent lane at all.

Owners also ask the agent to "just watch Gmail" because the phone app already shows every account in one list. That unified view is for a human. The agent connection should name one mailbox. If the tool's account picker shows the founder's address first, stop and create the agent user before you click connect.

| Job the owner wants | Mailbox the agent should hold | Mailbox the agent should not hold |
| --- | --- | --- |
| File receipts and newsletters | Dedicated agent mailbox | Owner's personal inbox |
| Draft onboarding replies | Onboarding agent mailbox | Shared support@ as a member |
| Watch new sales leads | Leads agent mailbox or a forwarded label | The whole company mail tenant |
| Answer angry complaints | Complaint drafts in the agent mailbox, human send from the team | Unattended send-as on support@ |
| Clean the founder's morning pile | Nothing, until a person sorts what is agent work | The founder's full Gmail |

A useful test is Friday afternoon. Open the agent's mailbox and the shared inbox side by side. If you cannot tell which threads the agent was supposed to touch, the agent is managing too much mail.

### Entire Inbox Access Fails in Ordinary Ways

The failures are ordinary. The agent archives a thread a salesperson still needed. It replies to a vendor as if the vendor were a customer. It quotes an internal note because that note sat three messages down in the same conversation. None of those require a dramatic jailbreak. They only require a mailbox that holds more than the job.

Keep the job small enough that a wrong move is obvious. A dedicated mailbox makes the wrong move obvious, because anything outside that mailbox was never the agent's mail.

There's a staffing version of the same mistake. A person can manage a shared inbox because they know the company, the customers, and which threads to leave alone. An agent does not have that judgment unless the mailbox itself withholds the mail. Asking the agent to manage the entire inbox is asking it to impersonate that judgment across every class of message the business receives.

If the morning pile is the real pain, sort it with people first for one week. Label what is agent work. Forward only that label. You will usually find the agent job is smaller than the inbox, which is the point.

## Keep Onboarding, Complaints, and Meeting Mail on the Agent Address

Customer onboarding is a good first job for a dedicated mailbox, because the mail is repetitive and the path is known. A new customer fills a form, gets a welcome, gets a checklist, and gets a handoff to a person when something is missing. That whole loop can live on onboarding-agent@yourdomain.com without the agent ever opening support@.

Build the onboarding agent around the mailbox, not around a vague "handle new customers" instruction. The form receipt lands at the agent address. The agent drafts the welcome from that address. The checklist replies come back to that address. When a customer asks for a refund, a contract change, or a person, the thread leaves the agent lane and lands with the team.

Complaints work the same way, with a tighter fence. A complaint agent can collect the facts, draft a calm reply, and flag the thread. It should not send as support@ on its own, and it should not rummage through unrelated support history to "get context." If the team wants the agent to see the original complaint, forward that one thread. Do not hand over the complaint archive.

Meeting mail is the third common trap. An agent that books meetings needs a calendar and a mailbox, and both should belong to the agent lane. If the agent books from the owner's calendar and sends from the owner's address, every customer now has a thread with the owner, including the threads the owner never read. Put booking mail on the agent address, and let a person step in when the meeting is a sales call that needs a human voice.

I covered the no-code version of standing up one job in [building a useful business AI agent without writing any code](/blog/building-a-useful-business-ai-agent-without-writing-any-code). The ticket in that post still applies here. One job, one app, one gated write. The mailbox is the app boundary for email work.

Onboarding is the right first mailbox because the inputs are predictable. A form receipt has a name, an email, and a missing-info list. The agent can draft from that receipt without searching five years of support history. If the onboarding job seems to need the whole support archive, the job is no longer onboarding. It is account archaeology, and that belongs with a person.

Complaints are a worse first mailbox if the agent can send. A complaint reply is the company's word. Let the agent collect the order number, the date, and the ask. Let a person decide the remedy. The dedicated mailbox still helps, because the draft lives in a lane you can review without opening every other support thread.

Meeting mail fails when the agent is helpful in the wrong identity. A customer who books through the agent address knows they are in a scheduling lane. A customer who gets a calendar invite from the owner thinks the owner saw the request. Put the invite on the agent identity until a person takes the meeting.

### Onboarding Mail Map

| Step | Where the mail lives | Who acts |
| --- | --- | --- |
| Form receipt | Forwarded or sent to onboarding-agent@ | Agent reads the receipt |
| Welcome draft | Drafts folder on the agent mailbox | Agent writes, person reviews if the template is new |
| Missing-info follow-up | Same agent mailbox | Agent drafts, person sends while the template is new |
| Customer asks for a human | Team inbox or a named owner | Person takes the thread |
| Refund, legal, or contract | Team inbox only | Person only |

Keep that map on one page. If a step is missing a mailbox, the agent will borrow whichever inbox is already connected.

### Complaints and Meetings Need the Same Split

A complaint that starts at support@ can still be copied to complaints-agent@ for a draft. The customer keeps writing to the address they already used. The agent never becomes a hidden member of the complaint queue. Meeting requests that arrive at the agent address stay there until a person confirms the booking rules. The owner's calendar stays the owner's calendar unless you deliberately share free-busy, not the whole mailbox.

Do not give onboarding, complaints, and meetings the same agent mailbox on day one. Those jobs have different blast radii. A welcome draft that goes to the wrong new customer is a mess. A complaint draft that goes out as the company is a bigger mess. Start with onboarding on its own address. Add a second mailbox when the first lane is boring.

If a customer writes the public address and the agent address in the same week, the team should still answer from the public address. Two voices on one customer is how a simple onboarding question turns into a contradiction. The agent drafts. The team decides which address speaks.

## Constraints and Unpublished Agents Still Fail on a Shared Inbox

Product controls help, and they still do not replace the mailbox split. [Zapier's publish documentation, updated October 1, 2026](https://help.zapier.com/hc/en-us/articles/42070243063053-Publish-and-manage-agent-versions), says an unpublished Zapier Agent only runs during testing, and publishing is what activates the trigger. If you never publish, the agent won't watch a live inbox on its own. That's useful. It isn't a mailbox plan.

An unpublished agent can still be tested against whatever Gmail account you connected during setup. If that test account is the shared company inbox, the test already opened mail the agent should never have seen. Publish state controls whether the trigger is live. The connected mailbox controls what the agent can read while you are testing and after you go live.

OpenAI's workspace agent docs draw a similar line on action constraints. Constraints govern what the agent can ask an app to do. They do not filter or restrict the data an app returns. A builder can block a search for the word "confidential," and a different allowed search can still return a message that contains that word. If the connected mailbox is support@, a constraint is a thin rule sitting on top of a wide inbox.

That's why I treat constraints as a second lock after the mailbox. The first lock is the mailbox. Connect onboarding-agent@, then add a constraint that outbound mail can only go to the customer domains or addresses that belong to that onboarding job. If a constraint fails, the agent still cannot open the rest of the company mail, because that mail was never in the connected mailbox.

| Control | What it actually limits | What it does not limit |
| --- | --- | --- |
| Zapier Agent left unpublished | Live triggers stay off | Test runs against whichever mailbox you connected |
| Workspace agent action constraint | What the agent may ask the mail app to do | What the mail app returns from an allowed action |
| Dedicated agent mailbox | Which mail exists inside the connection | A bad draft inside that smaller mailbox |
| Shared inbox membership | Almost nothing, once the agent is a member | Read, send, and delete across the team pile |

Do not skip the unpublished test. Do run that test against the dedicated mailbox. A clean test on the wrong inbox is still the wrong setup.

What happens if you never publish a Zapier Agent is simple: it only runs during testing. That's a useful pause. Use the pause to prove the connected mailbox is the dedicated one. Send a message to support@ that you do not forward. Run the test. If the agent can see that message, the connection is still on the shared inbox, published or not.

Action constraints fail the same way on a wide mailbox. OpenAI's workspace agent docs say a constraint can stop the agent from searching for a term, and an otherwise permitted action can still return a message that contains that term. If support@ is connected, "confidential" can still come back inside a normal customer search. If only onboarding-agent@ is connected, the confidential payroll thread was never in the mailbox to return.

### Publishing Does Not Choose the Mailbox for You

When you do publish, the trigger starts watching the mailbox you already connected. Zapier's own trigger docs treat a Gmail new-email trigger as a live event source after publish. If that Gmail connection is support@, publish day is the day the agent starts seeing the team's mail in production. Connect the agent mailbox first, test on that mailbox, then publish.

The same order applies to a scheduled workspace agent. A schedule doesn't care whether the mailbox is shared or dedicated. It only cares that the connection works. You have to care which mailbox that connection opens.

Test with mail the agent should not see. That's the only test that proves the mailbox split. A test that only sends mail to the agent address proves the agent can read its own inbox. It doesn't prove the agent is locked out of support@. Put one decoy message in the shared inbox, leave it unforwarded, and confirm the agent cannot find it.

Write the connected account name in the same note as the public address. When someone later reconnects Gmail, they should see the agent user, not the founder's login. Most mailbox accidents I see start as a reconnect, not as a brand-new build.

## Cut the Agent Over to Its Own Mailbox in One Week

You can move an agent off the shared inbox in five working days without freezing customer mail. The team keeps answering support@. The agent gets a new address, a short forwarding list, and a Friday audit. Do not try to redesign every workflow in the same week.

Day one is identity. Create the agent user, turn on the mailbox, and write down the From address. Tell the team which jobs will move. Leave the public inbox alone.

Day two is connection. Point the agent at the new mailbox only. Remove the shared inbox connection if it was already there. Send a test message to the agent address and confirm the agent can see that message and cannot see a message sitting only in support@.

Day three is forwarding. Pick one label or one form receipt and forward only that into the agent mailbox. Watch the copies. If the agent needs a thread the forward missed, add that one path. Do not "just connect support@ for now."

Day four is outbound identity. Any draft the agent writes should come from the agent address, or it should stay a draft for a person to send from the team address on purpose. Mixed From lines are how customers lose track of who they are talking to.

Day five is the audit. Open the agent sent folder, the agent inbox, and the shared inbox. Confirm the agent did not send as the company, did not delete team mail, and did not receive password resets. If any of those failed, shut the agent connection off and fix the mailbox before Monday.

| Day | Work | Pass check |
| --- | --- | --- |
| Monday | Create the dedicated mailbox and name the job | The agent address exists and the team knows it |
| Tuesday | Connect only that mailbox | A support@-only message is invisible to the agent |
| Wednesday | Forward one narrow mail path | The agent sees the copies and nothing else |
| Thursday | Lock the From address | Drafts and sends show the agent identity |
| Friday | Audit sent, inbox, and resets | No shared-inbox send, delete, or recovery mail |

Keep the parent approval habit in place while you do this. The mailbox split doesn't replace a human yes on outbound mail. It makes that yes safer, because the draft you are reading came from a lane you can actually see.

Tell customers only if the address they write to is changing. If support@ stays the public door, you don't need a customer announcement. You need an internal note. If you do publish the agent address, say what it is for. "Onboarding receipts and scheduling" is clear. "Our AI inbox" is how people start sending complaints, invoices, and password resets to a mailbox that should stay narrow.

Keep the old shared-inbox connection disabled, not merely unused. An unused connection is how next month's agent rebuild finds support@ still sitting in the account picker. Remove it. Then the next person who opens the builder has to choose the dedicated mailbox on purpose.

### Signs the Cutover Is Not Done

The cutover is unfinished if any of these are still true:

- The agent can search support@ or the owner's Gmail.
- Customers receive agent mail that looks like it came from a person who never saw it.
- Password reset mail can land in the agent mailbox.
- The team cannot shut the agent off without also shutting down the public inbox.
- Friday's sent folder mixes human replies and agent replies with no way to separate them.

Fix the mailbox before you add a second job. A second job on a shared inbox doubles the blast radius. A second job on a second dedicated mailbox keeps each lane small.

Run the Friday audit even after the first clean week. Mailboxes drift. Someone adds a forward "just for this campaign." Someone reconnects the founder's Gmail because the agent user hit a login prompt. The audit is five minutes: agent inbox, agent sent folder, shared inbox, and a search for reset mail. If those four look right, the lane is still small.

When the lane stays small for a month, you can add the next job on its own address. You still don't graduate the agent onto support@. The public inbox stays the human front door.

## Frequently Asked Questions

### How do I schedule a Hermes Agent draft without posting it?

**Schedule a Hermes job that writes the draft into the dedicated agent mailbox and delivers the result back to you, without using email as the delivery target.** [Hermes cron documentation](https://hermesagent.com/docs/user-guide/features/cron) says a job's final response is delivered to the configured deliver target, and email is one of those targets. If the job is supposed to leave a draft, keep delivery on your chat or a local file, and leave the message in the agent mailbox Drafts folder.

The [Hermes agent email guide](https://hermesagent.com/docs/guides/agent-email-address) also says to confirm before outbound sends, which is the right default while the draft is still sitting unsent. Point that job at the dedicated mailbox only. A scheduled draft that lands in the shared inbox is already mixing agent work with the team's mail.

### How do AI agents make decisions without human input?

**Agents pick the next tool or reply from the instructions, the mailbox they can see, and the tools they are allowed to call, which is why the mailbox has to be small before you let them run.** A model does not pause on its own just because a thread looks sensitive. [OWASP's August 4, 2026 LLM Top 10](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) tells builders to limit blast radius because the model can still be fooled.

If the agent can see the shared inbox, its next decision can pull from mail the job never needed. Give it one mailbox, and the decisions stay inside that lane. Human review still matters on the send. The mailbox decides what the agent was allowed to think with.

### Where does Hermes Agent stage a skill write when write approval is on?

**When skill write approval is on, Hermes stages the write under `~/.hermes/pending/skills/` instead of committing it.** The [Hermes skills documentation](https://hermesagent.com/docs/user-guide/features/skills) says every `skill_manage` write is staged when `skills.write_approval` is true, and that staged writes survive restarts in that pending folder. Review the staged skill before it lands, the same way you would review a mail draft.

That gate is about skill files, not about the company inbox. Keep the agent's mail on its dedicated mailbox anyway, so a skill change cannot suddenly point the agent at support@. A pending skill and a dedicated mailbox are two different fences, and you want both.

### Can an AI agent replace a human employee for certain tasks?

**An agent can take a narrow, repetitive mail task, and it still should not take the shared inbox that a person uses to run customer relationships.** Filing receipts, drafting a first onboarding reply, and watching one lead address are fair agent jobs. Owning support@, promising refunds, and speaking as the company on a complaint are people jobs.

[NIST AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) asks teams to differentiate human roles around AI systems. The mailbox split is how that shows up on email. If the agent and the team share one inbox, nobody can see which role actually answered the customer.

### How do I build an AI agent that can send emails and book meetings?

**Give that agent its own mailbox and a calendar scoped to the booking job, then keep send and book actions on those agent identities.** If the agent sends from the owner's address, every customer thread lands in the owner's mail. If it books on the owner's calendar with no fence, the agent can move meetings the owner already promised.

Put booking mail on the agent address, share only the free-busy you mean to share, and keep the first live weeks on drafts a person can still stop. The dedicated mailbox is what makes those drafts auditable. A meeting booked from the wrong identity is hard to unwind after the customer already has the invite.

### How do I build an AI agent that handles customer complaints?

**Let the complaint agent draft from a dedicated mailbox, and keep the original complaint thread in the team inbox unless you forward that one conversation.** Complaints carry refunds, legal heat, and tone that a customer will screenshot. The agent can collect facts and write a calm first draft.

A person still owns the send from the public address when the reply is the company's word. Do not add the agent as a member of support@ just because the complaint arrived there. Forward the one thread, draft in the agent lane, and let the team speak as the company.

### How do I split find, draft, and the send on one Hermes Agent profile?

**Keep find, draft, and send on the same dedicated mailbox, and treat them as three separate steps instead of one "handle email" instruction.** Find means the agent may search only the agent mailbox. Draft means the reply is saved in that mailbox's Drafts folder. Send means a later action from that same From address, after a person has had the chance to stop it.

The [Hermes email guide](https://hermesagent.com/docs/guides/agent-email-address) already separates operating a mailbox from chatting with the agent by email, and it tells you to confirm before outbound sends. One profile can do all three steps. It still should not do them from the shared company inbox. If find can search support@, draft and send will eventually follow that wider mail.

### How do I build an AI agent for my business without coding?

**Start with one mail job, one dedicated mailbox, and a no-code builder that can connect that mailbox without borrowing the shared inbox.** You do not need to write software to create the user, connect the agent, and test a forwarded receipt. You do need to refuse the default of "connect the Gmail I already have open."

I walked through the no-code ticket in [building a useful business AI agent without writing any code](/blog/building-a-useful-business-ai-agent-without-writing-any-code). Add the mailbox line to that ticket before you publish anything. If the builder can only see the founder's account, create the agent user first, then come back and connect that user.

### Should I grade the path an AI agent took or the end state?

**Grade both: the customer outcome, and whether the agent stayed inside its dedicated mailbox to get there.** A reply can look fine in the end state and still have been written after the agent searched support@ or the owner's Gmail. That path is the failure, even if the customer liked the wording.

Check the connected mailbox, the From address, and the sent folder. If any of those show the shared inbox, the run failed, no matter how clean the final email looked. A good end state on the wrong mailbox is how teams talk themselves into leaving the agent on support@.

## Get the Weekly Mailbox and Agent Breakdown

I send one email a week with one real agent setup, one mailbox or approval rule, or one AI visibility breakdown from the work I run at Spurlock Studios LLC. If you want the next one in your inbox, join the list on the [contact page](/contact). Every new post also publishes to the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. Sign up on that page if you want the weekly note.
