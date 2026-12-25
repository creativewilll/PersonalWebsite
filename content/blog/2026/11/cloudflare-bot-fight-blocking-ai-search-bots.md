---
title: "When Cloudflare Bot Fight Mode Accidentally Blocks ChatGPT and Perplexity"
slug: "cloudflare-bot-fight-blocking-ai-search-bots"
date: "2026-11-20"
lastModified: "2026-11-20"
author: "William Spurlock"
readingTime: 31
categories:
  - "AI Visibility"
tags:
  - "Cloudflare Bot Fight Mode"
  - "OAI-SearchBot"
  - "GPTBot"
  - "PerplexityBot"
  - "WAF 403"
  - "AI search bots"
  - "ChatGPT"
  - "Perplexity"
  - "AI visibility"
featured: false
draft: false
excerpt: "Cloudflare Bot Fight Mode can challenge OAI-SearchBot, GPTBot, and PerplexityBot even when robots.txt allows them, so ChatGPT and Perplexity never get the page."
coverImage: "/images/blog/cloudflare-bot-fight-blocking-ai-search-bots.png"
coverImageAlt: "A frosted glass gate in a dark stone corridor, with cyan and amber light beams stopping against the glass."
seoTitle: "Cloudflare Bot Fight Blocks AI Bots | William Spurlock"
seoDescription: "Does Cloudflare Bot Fight Mode block GPTBot, OAI-SearchBot, and PerplexityBot? It can 403 them even when robots.txt allows the crawl. Check the edge first."
seoKeywords:
  - "Cloudflare Bot Fight Mode AI search bots"
  - "Bot Fight Mode blocking ChatGPT"
  - "OAI-SearchBot 403 Cloudflare"
  - "PerplexityBot Cloudflare WAF"
  - "GPTBot Bot Fight Mode"
  - "Super Bot Fight Mode AI crawlers"
  - "Cloudflare 403 AI visibility"
aioTargetQueries:
  - "Does Cloudflare Bot Fight Mode block GPTBot, OAI-SearchBot, and PerplexityBot?"
  - "Why is my website traffic dropping even though I rank on Google?"
  - "Can a WAF custom rule skip Cloudflare Bot Fight Mode?"
  - "Does Super Bot Fight Mode treat PerplexityBot as a verified bot?"
  - "How do I tell a Bot Fight challenge from a robots.txt disallow?"
  - "Does the Search generative AI control block AI Overviews even when schema is valid?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "llms-txt-robots-txt-and-ai-crawlers-who-should-read-your-site"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Cloudflare"
  - "Bot Fight Mode"
  - "Super Bot Fight Mode"
  - "ChatGPT"
  - "OpenAI"
  - "OAI-SearchBot"
  - "GPTBot"
  - "ChatGPT-User"
  - "Perplexity"
  - "PerplexityBot"
  - "Google"
  - "Googlebot"
serviceTrack: "ai-visibility"
---
# When Cloudflare Bot Fight Mode Accidentally Blocks ChatGPT and Perplexity

Cloudflare Bot Fight Mode can challenge GPTBot, OAI-SearchBot, and PerplexityBot even when robots.txt already allows those crawlers. Those bots don't complete a JavaScript challenge, so ChatGPT and Perplexity get a challenge page or a 403 instead of the article you published.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I already covered who should be allowed to read the site in [llms.txt, robots.txt, and AI crawlers](/blog/llms-txt-robots-txt-and-ai-crawlers-who-should-read-your-site). This spoke stays on the accidental block. The parent owns allow and deny. This post owns the 403 that happens after you already said yes.

The receipts behind that work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients. I've been SEO certified since 2021, and the same fetch test still decides whether an answer engine can quote you. A shop owner can spend a week on copy, then lose the page to a free security toggle that treats a search crawler like a scraper.

That's the split I want you to hold onto. Access rules decide if the bot may knock. The edge decides if the knock ever reaches the page. Bot Fight Mode sits on the second half of that split, which is why a site can pass a robots.txt check and still go quiet in ChatGPT.

I wrote this for the owner who already cleaned up robots.txt and still can't get ChatGPT to open a live URL. If the text file still disallows the search bot, start with the parent post. If the text file already allows the bot and the fetch still dies, stay here and check Cloudflare.

## The Challenge Sits in Front of the Page You Already Allowed

Bot Fight Mode is a free Cloudflare toggle that challenges traffic matching known bot patterns across the whole domain. [Cloudflare's Bot Fight Mode docs](https://developers.cloudflare.com/bots/get-started/bot-fight-mode/) say it identifies that traffic, issues computationally expensive challenges, and cannot be customized with WAF custom rules. A crawler that can't run the challenge never receives your HTML.

That's a different failure from a Disallow line. robots.txt is a request the crawler can read. A challenge is a wall the crawler has to solve. Most AI search fetchers don't solve browser challenges, so the fetch dies at the edge and the answer engine never sees the headline, the offer, or the city.

I still see owners fix the text file, then leave Bot Fight Mode on because a host or a plugin turned it on during setup. The homepage still looks fine in Chrome. ChatGPT still can't quote the service page. The owner blames the copy. The copy never left Cloudflare.

The first useful question is simple. Did the crawler get your page, or did it get Cloudflare's challenge? Everything else in this post is how to answer that without rewriting the access policy the parent already owns.

A host can turn Bot Fight Mode on during a security wizard and never mention AI search. The owner sees a green "protected" badge and assumes the site is safer. Safer for junk traffic can still mean closed for OAI-SearchBot. Those two outcomes can land on the same afternoon.

### What Bot Fight Mode Actually Does on a Free Plan

Cloudflare describes Bot Fight Mode as a simple free product. When it's on, it watches the whole zone, not one path. There's no endpoint picker and no per-bot exception on that free toggle. If the request looks like a known bot pattern, the product can challenge it.

The same docs say Bot Fight Mode and Super Bot Fight Mode share the technology behind Bot Management, and that they may also challenge API or mobile app traffic. That's the clue for AI visibility. A legitimate automated client can get the same treatment as a scraper, because the free product is built to raise the cost of automation, not to sort ChatGPT search from a junk crawler.

JavaScript Detections turn on with Bot Fight Mode and cannot be turned off. A person in a browser can pass that check. A search crawler that doesn't run the challenge script cannot. That's why a 200 in your browser is a weak comfort.

Cloudflare also notes that Bot Fight Mode can challenge API or mobile app traffic. If your booking widget or uptime monitor started failing the same week ChatGPT went quiet, look at the same toggle. One free product can break several automated clients at once.

### Why a Search Crawler Fails a Browser Challenge

OAI-SearchBot is built to fetch pages and surface them in ChatGPT search. [OpenAI's crawler overview](https://developers.openai.com/api/docs/bots) says sites opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though they can still appear as navigational links. OpenAI also recommends allowing that bot and allowing requests from its published IP ranges.

A challenge page is not an opt-out you wrote. It's a failed fetch. The crawler asked for the URL, Cloudflare asked for a computation a browser can do, and the crawler left with something other than your article. ChatGPT search then has nothing current to quote from that URL.

Perplexity has the same problem on its own docs. [Perplexity's crawler guide](https://docs.perplexity.ai/guides/bots) says PerplexityBot surfaces and links websites in Perplexity search, and it is not used to crawl content for AI foundation models. The same guide says Cloudflare Bot Fight Mode can't be skipped with WAF custom rules, and that Bot Fight Mode can still challenge Perplexity bots even when a custom allow rule matches.

GPTBot is the training crawler. If you meant to keep training closed, a challenge on GPTBot can look like success. The accident is when the same toggle also challenges OAI-SearchBot or PerplexityBot, which are the fetchers that send citations and links.

ChatGPT-User is the live fetch when a person pastes your URL and asks ChatGPT to read it. OpenAI says that agent is not used to determine whether content may appear in Search. A Bot Fight challenge can still break that live open. The buyer sees a model that can't load the page, even if search indexing was already thin.

## Does Cloudflare Bot Fight Mode Block GPTBot, OAI-SearchBot, and PerplexityBot?

**Yes, it can. Bot Fight Mode challenges traffic that matches known bot patterns, it cannot be skipped with WAF custom rules, and Perplexity's own crawler docs say it can still challenge Perplexity bots.** OpenAI's search bot and training bot are automated clients too, so a free-plan challenge can stop OAI-SearchBot and GPTBot even when robots.txt allows them.

Cloudflare publishes the mechanism, and the mechanism is enough. Known bot patterns get a challenge. Skip, Bypass, and Allow in the Ruleset Engine have no effect on Bot Fight Mode. A crawler that can't finish the challenge doesn't get the page. Cloudflare does not publish a sentence that says those three user-agents fail on every zone, so I treat a live challenge in Security Analytics as the proof.

That's enough to treat a sudden ChatGPT or Perplexity silence as an edge problem until the logs say otherwise. I don't start by rewriting the article. I start by asking what the crawler actually received.

### Three Crawlers, Three Different Jobs, One Challenge

The parent post already splits training from search. I won't rebuild that directory here. For this failure, you only need to know which fetcher went quiet.

| Crawler | Who runs it | Job on your site | What a Bot Fight challenge costs you |
| --- | --- | --- | --- |
| OAI-SearchBot | OpenAI | Surfaces sites in ChatGPT search | ChatGPT search answers can drop the page |
| GPTBot | OpenAI | Crawls content that may be used in training | Training stays closed, which may be what you wanted |
| ChatGPT-User | OpenAI | Fetches a page when a person asks ChatGPT to open it | A pasted URL can fail even if search indexing is fine |
| PerplexityBot | Perplexity | Surfaces and links sites in Perplexity search | Perplexity citations can drop the page |
| Perplexity-User | Perplexity | Fetches a page to answer a live question | A live Perplexity answer can miss the URL |

OpenAI says OAI-SearchBot and GPTBot settings are independent. You can allow search and disallow training. Bot Fight Mode doesn't honor that split. It challenges bot-like traffic on the zone. That's how a training block you never wrote can land on the search bot you meant to keep.

### What the Crawler Gets Instead of Your Article

The failed fetch usually looks like one of three things. The crawler gets a Cloudflare challenge interstitial. The crawler gets a 403. Or the crawler gets a short block page that isn't your HTML. I don't treat any of those as a quote-ready document.

Your browser can still show a 200 with the full article, because you passed the JavaScript check. That's why owners argue with me from a screenshot. The screenshot is the human path. The crawler path is the one ChatGPT uses.

| What you see | What it usually means | What to check next |
| --- | --- | --- |
| Browser 200, crawler challenge | Bot Fight Mode or another bot product is challenging automated clients | Security Analytics, Service field |
| Browser 200, crawler 403 | A WAF rule, an AI crawler policy, or a bot product blocked the fetch | Which Cloudflare product issued the block |
| Browser 200, crawler gets robots.txt only | The bot reached the host, then stopped on a Disallow | Parent access policy, not this spoke |
| Browser and crawler both fail | Origin, DNS, or a site-wide outage | Host status before you touch bot settings |

If the crawler never got past Cloudflare, rewriting headings won't help. The engine can't quote a page it didn't receive.

I also check whether the challenge is intermittent. A crawler can get a 200 on Monday and a challenge on Thursday if someone flipped Bot Fight Mode back on after a plugin update. One clean fetch is a snapshot. Security Analytics over several days is the pattern.

## A Clean Browser View Hides the Fetch ChatGPT Actually Gets

A person opening the site is the wrong test for this failure. You have cookies, a full browser, and a JavaScript engine. OAI-SearchBot has a user-agent, a published IP range, and a job to fetch HTML. If Cloudflare challenges that job, your Chrome session never sees it.

I check the crawler path before I check the design. The designed page can be excellent. The fetch can still be a challenge. Those two facts can both be true on the same afternoon.

This is also why Search Console can look calm. Search Console reports Google's view of the site. Googlebot is a long-standing search crawler. ChatGPT search uses OAI-SearchBot. A Google pass doesn't prove that OpenAI or Perplexity got the same 200.

### The Human Path and the Crawler Path

The human path is the one you already know. You type the URL, the page loads, the cookie banner sits in the corner, and the article is there. If a consent wall is hiding the body after that load, that's a different spoke. I covered that first-HTML failure in [why cookie banners hide body copy from AI crawlers](/blog/cookie-banners-hiding-body-copy-from-ai-crawlers).

The crawler path starts earlier. The request hits Cloudflare. Bot Fight Mode decides whether the client looks like a bot. If it does, the client gets a challenge. Only after that would the origin HTML matter. A cookie check on a page the crawler never received is wasted work.

I keep those checks in order. First, did the bot get through the edge? Second, did the first HTML contain the article? Third, is the copy worth quoting? Most accidental AI silences I see fail at step one or step two.

### Why Search Console Is a Weak Proxy Here

Search Console URL Inspection can tell you whether Google could fetch a URL. It cannot tell you whether OAI-SearchBot got a Bot Fight challenge last night. Those are different clients, different IP ranges, and different products in the Cloudflare dashboard.

Google's own generative AI docs still start with access. [Google's generative AI optimization guide, last updated December 2, 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), says a site has to meet Search technical requirements, including being accessible, before generative features can use it. That's Google's door. ChatGPT and Perplexity have their own doors, and Cloudflare sits in front of both.

If Google still ranks the page and ChatGPT stopped naming you, don't start with a content rewrite. Check the edge. A ranking can survive on Googlebot while OAI-SearchBot is stuck on a challenge.

The same split shows up when a buyer says, "I asked ChatGPT to open your site and it failed." That live open uses ChatGPT-User. Google rankings don't test that client. Cloudflare does.

## Three Cloudflare Switches That Look Like the Same Lock

Owners mix up four controls because they all live near the word bot. robots.txt, Bot Fight Mode, Super Bot Fight Mode, and AI crawler policies are not the same switch. Changing the wrong one leaves the challenge in place.

The parent owns robots.txt and llms.txt. I won't rewrite that policy here. For this spoke, you only need to know that a clean text file does not turn Bot Fight Mode off.

| Control | What it actually does | Can a WAF Skip rule bypass it? | What a mistaken setting does to ChatGPT search |
| --- | --- | --- | --- |
| robots.txt | Asks crawlers not to fetch paths | Not a Cloudflare product | OAI-SearchBot can honor a Disallow and skip the page |
| Bot Fight Mode | Challenges known bot patterns on the whole zone | No | Search bots can get a challenge even when robots.txt allows them |
| Super Bot Fight Mode | Challenges or blocks by bot category, with Skip rules | Yes, Skip runs first | A category set to Block can stop automated search clients |
| AI crawler and agent policies | Allow or block Search, Agent, and Training behaviors | Separate policy screen | Search set to Block keeps the page out even if Bot Fight is off |

Cloudflare's [AI crawler and agent access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) split Search, Agent, and Training. Search is the behavior that collects or indexes content to answer questions later. Training is the behavior that takes content to train or fine-tune a model. Those are intentional policy choices. Bot Fight Mode is the accidental cousin, because it doesn't ask which of those jobs you wanted to keep.

### Bot Fight Mode Cannot Be Skipped

Cloudflare is blunt about this. You cannot bypass or skip Bot Fight Mode using WAF custom rules or Page Rules, because Bot Fight Mode does not run on the Ruleset Engine. Skip, Bypass, and Allow in that engine have no effect.

That's the trap after a well-meaning WAF edit. Someone adds a custom rule that allows a user-agent, tests the homepage, and assumes the crawler is free. If Bot Fight Mode is still on, the challenge can still fire. Perplexity's Cloudflare notes say the same thing in plain language.

There is one Cloudflare detail worth knowing. Bot Fight Mode can still trigger if you have IP Access rules, but it will not trigger if an IP Access rule matches the request first. That's a Free-plan path if you match published crawler IPs. It is not a WAF Skip. Don't confuse the two screens.

### Super Bot Fight Mode Is a Different Product

[Cloudflare's Super Bot Fight Mode docs](https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/) say the product is included on Pro, Business, and Enterprise. It adds configurable actions per bot category, bot analytics, and exceptions through WAF custom rules. Custom rules run before Super Bot Fight Mode. A Skip action can let a request bypass that phase.

If you upgrade, Cloudflare says to turn Bot Fight Mode off. Leaving both mental models in your head is how people write a Skip rule and wonder why the free toggle still challenges the bot.

Super Bot Fight Mode still needs a human choice on verified bots, definitely automated traffic, and likely automated traffic. A setting that challenges verified bots can still hit a search crawler Cloudflare recognizes. A setting that only allows verified bots can still miss a crawler Cloudflare no longer treats as verified.

### AI Crawler Policies Are the Intentional Block

If Security Analytics shows an AI crawler policy block, that's a policy choice, not a Bot Fight accident. Cloudflare's policy screen can Block Search, Agent, or Training across the zone. New domains default those behaviors to Allow. An older zone can still carry a Block from a setup wizard or a panicked afternoon.

I check that screen after I check Bot Fight Mode. If Search is set to Block, turning Bot Fight Mode off won't restore ChatGPT citations. If Search is set to Allow and Bot Fight Mode is challenging OAI-SearchBot, the policy screen is already where you wanted it, and the free toggle is the leftover problem.

Training can stay blocked if that's your choice. This post doesn't reopen that debate. It only asks you not to let a zone-wide challenge erase the Search allow you already set.

Cloudflare says new domains default Search, Agents, and Training to Allow. An older zone can still carry a Block from onboarding. Read the current policy screen. Don't assume last year's default is still in place.

## Why Is My Website Traffic Dropping Even Though I Rank on Google?

**Google rankings can hold while ChatGPT and Perplexity go quiet, because Googlebot and OAI-SearchBot are different clients and Cloudflare can challenge one without challenging the other.** Search Console can still show impressions while answer engines stop fetching the page, so a traffic drop with stable Google ranks is a reason to check Bot Fight Mode and WAF 403s before you rewrite the article.

I see this pattern on service sites that still sit on page one for a branded query. The owner checks Search Console, sees the usual Google line, and assumes the site is open. Then a buyer says ChatGPT recommended a competitor. The missing piece is often the fetch, not the ranking.

I don't put a traffic percentage on that story, because the useful test is the fetch. If Google can fetch the URL and OAI-SearchBot gets a challenge, the Google rank was never the whole picture. Run that test on the page that used to get named, then look at the Service field in Cloudflare.

### Googlebot and OAI-SearchBot Are Not the Same Visitor

Googlebot is built for Google Search. OAI-SearchBot is built for ChatGPT search. PerplexityBot is built for Perplexity search. A WAF or bot product can treat those clients differently, especially when one is a long-verified search crawler and another is an AI search bot that a free toggle lumps in with scrapers.

That's why "we still rank" is a weak defense. Ranking proves Google still has a copy it can show. It doesn't prove ChatGPT fetched the live page this week. Answer engines that search the live web need a successful fetch, not a memory of last quarter's Google crawl.

If branded Google traffic is steady and AI referral traffic fell off, put the crawler names in the log filter. Look for OAI-SearchBot, ChatGPT-User, PerplexityBot, and Perplexity-User. A pile of challenges or 403s on those names is a louder clue than another title rewrite.

### What a Drop Looks Like When the Edge Is the Cause

The drop usually shows up as silence, not as a Search Console coverage error. ChatGPT stops citing the service page. Perplexity cites a directory instead. A buyer pastes your URL into ChatGPT and the model says it can't open the page. Meanwhile the site still loads for you.

I keep a broader list of these hide-the-business failures in [website mistakes that hide your business from AI search engines](/blog/website-mistakes-that-hide-your-business-from-ai-search-engines). Bot Fight 403s belong on that list because they hide a page you already published. The copy can be fine. The crawler just never got it.

A second clue is timing. If the silence started the week someone turned on a security plugin, moved the site onto Cloudflare, or accepted a host default, check Bot Fight Mode before you commission new articles. New articles will hit the same challenge.

A third clue is a buyer who can open the site while the model cannot. The buyer is on the human path. The model is on the crawler path. If those two paths disagree, believe the crawler path.

## Skip Rules Don't Reach Bot Fight Mode

A Skip rule is the right tool for Super Bot Fight Mode and the wrong tool for Bot Fight Mode. Cloudflare says custom rules execute before Super Bot Fight Mode, and a Skip lets the request continue through the rest of the security stack. The same company says Skip has no effect on Bot Fight Mode.

If you're on a Free plan, writing a clever WAF expression will not create an exception to Bot Fight Mode. You either turn the toggle off, or you use an IP Access rule that matches first, or you move to a plan where Super Bot Fight Mode and Skip rules exist. Those are the real choices.

Perplexity's WAF notes walk through a Cloudflare custom rule that matches Perplexity user-agents to published IP ranges, then Skips Super Bot Fight Mode. The same notes warn that Bot Fight Mode can still challenge those bots. I follow that order. Confirm which product is on. Then write the exception that product actually honors.

### Free Plan Choices That Actually Change the Fetch

On Free, Bot Fight Mode is the included bot toggle. Super Bot Fight Mode is not. So the Free-plan repair is usually one of these:

- Turn Bot Fight Mode off if the challenges are hitting search crawlers you want.
- Add IP Access rules that match the published crawler IPs, because Cloudflare says Bot Fight Mode will not trigger if an IP Access rule matches first.
- Leave AI crawler Search policy on Allow if you want ChatGPT and Perplexity citations.
- Recheck Security Analytics after the change, because a 200 in Chrome is not the proof.

OpenAI publishes OAI-SearchBot IPs at `https://openai.com/searchbot.json` and GPTBot IPs at `https://openai.com/gptbot.json`. Perplexity publishes PerplexityBot IPs at `https://www.perplexity.ai/perplexitybot.json`. Use the live lists. Don't copy a stale range from a blog comment.

Matching user-agent alone is weak. Anyone can send a fake user-agent. Match the published IPs with the user-agent when you write an allow. That's the same advice Perplexity gives for WAF configuration.

On Free, Cloudflare says only one custom IP list is available, which isn't enough for both Perplexity bots if you try to store every range that way. IP Access rules and the live JSON lists are the practical Free-plan path. Recheck those lists when OpenAI or Perplexity publish a change.

### Paid Plan Choices With Super Bot Fight Mode

On Pro or Business, Super Bot Fight Mode can allow verified bots and Skip specific requests. Cloudflare's [verified bots docs](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/) say a verified bot identifies itself honestly and does not abuse that access. Historically, verified bots were excluded in default bot configurations. AI crawler policies now let you set Search, Agent, and Training yourself.

Don't assume PerplexityBot is still on that verified list. [Cloudflare's October 16, 2026 verified-bots post](https://blog.cloudflare.com/verified-bots-accountability/) says Cloudflare de-listed Perplexity's bot from the verified bot list in 2025 after it sought resources on sites that opted out and tried to get around blocks. A rule that only lets verified bots through can still treat PerplexityBot like an unknown client.

That's why I don't stop at the verified-bot checkbox. I look at the actual user-agent in Security Analytics. If PerplexityBot is getting challenged, a verified-bot allow didn't save it. Write the exception the logs say you need, or allow the category the logs say is being challenged.

### WAF 403s That Are Not Bot Fight Mode

A custom WAF rule can also 403 a crawler by user-agent, country, or a managed rule. Those blocks show up as WAF in Security Analytics, not as Bot Fight Mode. The repair is the rule, not the free toggle.

I still check both. A zone can have Bot Fight Mode on and a user-agent block sitting in custom rules. Turning one off leaves the other. The crawler still gets a 403, and the owner thinks the first fix failed.

Managed rules can also challenge odd clients. If the Service field isn't Bot Fight Mode, don't keep flipping Bot Fight Mode. Fix the product named in the event.

Country blocks and ASN blocks can do the same damage. If a crawler's published IPs sit in a range you blocked for abuse, the search bot dies with the scrapers. Check those rules before you blame the article.

## The Same-Day Check I Run on a Live URL

I can tell in one sitting whether Bot Fight Mode is the reason ChatGPT went quiet. The check is boring on purpose. Browser, crawler fetch, Cloudflare events, then the three bot screens. If those four agree, you know what to change.

Don't start in the CMS. Don't start in the blog editor. Start with the response a crawler would get.

### Fetch the URL the Way a Crawler Would

Open the page in a normal browser and confirm you get the article. Then fetch the same URL with a crawler user-agent from outside your own logged-in session. You're looking for a challenge, a 403, or a block page. A 200 with your headline is the pass.

A user-agent test from your laptop is a strong hint. It isn't the final word. Cloudflare can treat a real crawler IP differently from a spoofed user-agent on a home connection. Use the hint to know where to look. Use Security Analytics to name the product.

Also fetch `/robots.txt` with the same user-agent. If robots.txt itself is challenged, the crawler may never even read the allow rules you wrote. That's an edge failure, not a policy failure.

Fetch one money URL and one blog URL, not only the homepage. Bot Fight Mode is zone-wide, but a custom WAF rule can be path-specific. If `/` loads and `/services/furnace-repair` returns a 403, you're looking at a rule, not a site-wide outage.

### Read Security Analytics Before You Change a Toggle

Cloudflare says Bot Fight Mode challenges show up under Security, then Analytics, then Events, with Bot Fight Mode in the Service field. Super Bot Fight Mode events use Super Bot Fight Mode in that same field. Filter to the last few days and look for OAI-SearchBot, GPTBot, PerplexityBot, ChatGPT-User, and Perplexity-User.

Write down four things: the URL, the user-agent, the action, and the Service name. If the Service is Bot Fight Mode, a WAF Skip will not save you. If the Service is a custom rule, edit that rule. If the Service is an AI crawler policy, you're looking at an intentional Block, not an accident.

Then open Security Settings, filter by Bot traffic, and confirm whether Bot Fight Mode is on. Check Super Bot Fight Mode if you're on a paid plan. Check AI crawler policies last, so you don't "fix" an intentional Search Block by accident.

Save a screenshot of the Events row with the Service field visible. That's the receipt you show a host or a developer. "ChatGPT can't see us" is a symptom. "Bot Fight Mode challenged OAI-SearchBot on this URL" is the repair ticket.

### A Pass Checklist Before You Call the Page Open

- The browser gets a 200 and the real article.
- A crawler-style fetch gets the article, not a challenge or a 403.
- `/robots.txt` itself is reachable to the search bots you want.
- Security Analytics does not show Bot Fight Mode challenges on OAI-SearchBot or PerplexityBot.
- AI crawler Search policy is Allow if you want those citations.
- Super Bot Fight Mode, if used, is not challenging the search category you meant to keep.
- Any Skip or IP Access rule matches published crawler IPs, not user-agent alone.
- The same check passes on the homepage, a service page, and a blog post.

If any one of those fails, fix the fetch before you write another article. More copy doesn't help a crawler that never received the copy you already published.

## Keep the Crawlers You Want Without Leaving the Site Wide Open

You can keep bot protection and still let search crawlers read the site. The work is choosing the product that can tell those jobs apart. Bot Fight Mode cannot. Super Bot Fight Mode and AI crawler policies can, if you set them on purpose.

I don't tell owners to turn every security control off and hope. I tell them to stop using a zone-wide challenge as a substitute for a crawler policy. Challenge the junk. Let the search bots you want fetch a 200.

Training can stay closed if that's your call. Search is the job that sends citations. Mixing those two jobs is how a security toggle becomes an AI visibility outage.

### What to Leave On After the Search Bots Can Fetch

Keep the controls that still earn their keep. Rate limits on login forms, managed rules for known attacks, and a Training block if you don't want model training are all reasonable. None of those require challenging OAI-SearchBot on a public service page.

If you need exceptions for monitoring tools or your own API clients, Cloudflare points you to Super Bot Fight Mode, because that's the product with Skip rules. Free-plan Bot Fight Mode will keep challenging clients you forgot about, including uptime checks and AI search bots.

Recheck after any host migration. A new Cloudflare zone can inherit a default that the old host never had. The week after a DNS move is a common week for this failure.

### What I Do Not Change in This Repair

I don't rewrite robots.txt in this spoke. I don't add a new llms.txt lecture. I don't change the parent allow and deny list. If those files are wrong, fix them with the parent post. If those files are already right and the crawler still gets a 403, stay on the edge.

I also don't treat a ChatGPT screenshot as the only proof. Models can omit a brand for reasons that have nothing to do with Cloudflare. The fetch check is still first, because a blocked crawler makes every later theory untestable.

After the crawler gets a 200, go back to the first HTML, the offer, and the proof. That's the rest of AI visibility. This post only gets the door open.

### A Same-Day Repair Sequence

Start with Security Analytics. Name the product that challenged the crawler. If it's Bot Fight Mode, turn it off or put a matching IP Access rule in front of it. If it's Super Bot Fight Mode, set the right category action and add a Skip that matches published IPs. If it's an AI crawler Search Block you didn't mean to set, change that policy.

Then fetch the URL again with a crawler user-agent. Then ask ChatGPT or Perplexity to open the live page. Then wait. OpenAI says robots.txt changes can take about 24 hours to adjust. An edge change can show up faster, but I still recheck the next day before I call it done.

Don't start by rewriting the article. The article may already be good. The crawler just never received it.

If the host controls Cloudflare, send them the Events screenshot and the crawler name. Ask them to confirm Bot Fight Mode, Super Bot Fight Mode, and the Search policy. A vague "please allow AI" ticket usually comes back with robots.txt advice you already followed.

### Shops, Service Pages, and Blogs Fail the Same Edge Test

The template changes. The 403 doesn't. A product page, a city service page, and a blog post all need a successful fetch before any of the copy matters. Bot Fight Mode is zone-wide, so one toggle can hide every template at once.

That's why I check more than the homepage. Some owners only test `/` and assume the rest of the site is open. A crawler that can read the homepage and gets challenged on `/services` still can't quote the offer.

A location page, a product page, and a blog post can all fail on the same afternoon. Check one URL from each template you actually publish.

### Service Pages Lose the City and the Offer

A home-service page needs the trade, the city, the hours, and a plain offer in the HTML the crawler receives. If OAI-SearchBot gets a challenge, ChatGPT fills the gap with a competitor whose page actually loaded. The owner still sees a beautiful page in Chrome.

Emergency pages are the worst place for this. Someone asking for a same-day repair needs the city and the phone path. A challenge interstitial doesn't answer that prompt.

### Product Pages Lose Price and Stock Facts

A buyer asks ChatGPT for a size, a material, a ship window, or a price band. Those facts live on the product URL. If PerplexityBot gets a 403, Perplexity cites a marketplace that was allowed through. The shop can still rank on Google for the product name and still disappear from the AI answer.

Hosted shops add a second layer. The platform can sit behind Cloudflare, and an app can add its own bot rules. Check the live product URL, not the theme preview inside the admin.

### Blog Posts Lose the Opening Answer

A blog post can have a strong opening and still fail if the crawler never gets the HTML. Answer engines quote openings. Give them a fetch that actually returns the opening.

That's also why I still care about crawlable copy after the edge is fixed. The Bot Fight check comes first. The writing craft comes second. A perfect first paragraph behind a 403 is still a 403.

### Location Pages Lose the Door

A location page needs the city, the hours, and a plain way to reach the shop. If PerplexityBot gets a challenge on that URL, local prompts cannot confirm the door. The homepage might still mention the brand. The city page is the one that proves you serve that street.

Check one location URL with a crawler user-agent. If that fetch returns a challenge, the local facts never left Cloudflare, even if the homepage looks readable in Chrome.

## Frequently Asked Questions

### Does the Search generative AI control block AI Overviews even when schema is valid?

**Yes. Exclude keeps your links and content out of AI Overviews, AI Mode, and the Discover generative features Google names, even when schema is valid.** [Search Console help](https://support.google.com/webmasters/answer/16908024?hl=en) says Include is the default, the control is not a ranking signal for the rest of Search, and the worldwide rollout note is August 31, 2026. That Google switch is separate from Cloudflare. A site can be included in Search generative AI and still 403 OAI-SearchBot at the edge, so check both doors.

### How do I do an entity SEO audit for my website?

**Match the visible page, the Organization markup, and the live fetch, then write down the date you checked.** I keep the full sitting in [how to do an entity SEO audit for a website](/blog/how-do-i-do-an-entity-seo-audit-for-my-website). An audit that only reads schema in a browser misses a Bot Fight 403, because the crawler never received the page those entity strings sit on. Fetch first, then compare names.

### Which pages do I open during an entity SEO audit?

**Open the homepage, the About page, the contact page, and one money page a buyer would actually land on.** Those URLs carry the public name, the offer, and the proof. If Bot Fight Mode is challenging crawlers, open each of those URLs as a crawler too, because a zone-wide challenge can hide every template. A homepage 200 in Chrome is not enough.

### How do I compare the visible page to the Organization block?

**Read the name, logo, URL, and contact details a person can see, then read the same fields in the Organization markup.** [Google's Organization structured data guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/organization) says there are no required properties, and it recommends adding the properties that apply. If the crawler got a challenge instead of that HTML, the comparison never starts. Get a 200 first, then match the strings.

### What is an entity SEO audit for a website?

**An entity SEO audit checks whether the site, the markup, and the public profiles all name the same business in the same way.** The audit assumes a crawler can open the pages. A Cloudflare challenge breaks that assumption, because the entity strings never leave the edge. Run the fetch check, then do the name check. If the names already match and ChatGPT still can't open the URL, the audit isn't finished.

### Does Google require special schema for AI Overviews?

**No. Google says structured data isn't required for generative AI search, and there's no special schema.org markup you need to add.** The [generative AI optimization guide, last updated December 2, 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) still recommends ordinary structured data for rich-result eligibility. Schema on a URL that returns a Bot Fight challenge still doesn't help ChatGPT, because that crawler never received the markup.

### How do I use HowTo schema to get cited in AI answers?

**Put the steps in visible HTML a crawler can fetch, and don't treat HowTo markup as a citation switch.** [Google's August 8, 2023 Search Central post, updated September 14, 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes) says How-to rich results stopped showing on desktop and mobile as of September 13, 2023. Google's later generative AI guide also says there's no special schema required. If Bot Fight Mode 403s the how-to URL, neither the steps nor the markup get quoted.

### What tools do I use to test my schema markup?

**Use the Rich Results Test and URL Inspection for Google's view, then fetch the same URL as a search crawler to see whether Cloudflare returned the page.** Google's Organization guide tells you to validate with the Rich Results Test and to confirm the page isn't blocked by robots.txt, noindex, or a login. Add the edge check those Google tools don't run. A green schema test in your browser can sit on top of an OAI-SearchBot challenge.

### Should legalName and the public brand name be the same string?

**They should match when the public brand and the registered name are the same, and they can differ when the LLC name and the storefront name are different.** Google's Organization guide, last updated September 8, 2026, defines `legalName` as the registered legal name if it differs from `name`. Keep both strings honest on the page. A crawler that gets a 403 never sees either string, so fix the fetch before you argue about the legal suffix.

## Get the Weekly AI Visibility Notes

I send one email a week with one practical AI visibility check, one crawl fix, or one content pattern from the work I run at Spurlock Studios LLC. No recycled news roundups, just the next thing you can test on a live URL.

You can join the list on the [contact page](/contact), and every new post also publishes directly to the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next edge check in your inbox, sign up on that page.

The next check I send is usually a live URL, a crawler name, and the Cloudflare Service field. That's the same sitting this post walks through.
