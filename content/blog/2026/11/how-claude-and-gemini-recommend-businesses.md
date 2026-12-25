---
title: "How Claude and Gemini Decide Which Businesses to Recommend (Beyond ChatGPT and Perplexity)"
slug: "how-claude-and-gemini-recommend-businesses"
date: "2026-11-17"
lastModified: "2026-11-17"
author: "William Spurlock"
readingTime: 33
categories:
  - "AI Visibility"
tags:
  - "Claude recommendations"
  - "Gemini recommendations"
  - "Brave Search"
  - "Google Maps grounding"
  - "Knowledge Graph"
  - "AI visibility"
  - "Google-Extended"
  - "Search Console"
featured: false
draft: false
excerpt: "Claude picks businesses from Brave web search and workspace files. Gemini uses Google Search, Maps, and the Knowledge Graph. Here is how each one chooses."
coverImage: "/images/blog/how-claude-and-gemini-recommend-businesses.png"
coverImageAlt: "A frosted glass city globe with glowing shop lights, a blank brass ledger, and a radial glass disc on a dark reflective table."
seoTitle: "Claude and Gemini Recommend Shops | William Spurlock"
seoDescription: "Claude and Gemini pick businesses differently. Claude uses Brave web search and workspace files. Gemini uses Google Search, Maps, and the Knowledge Graph."
seoKeywords:
  - "how Claude and Gemini recommend businesses"
  - "how does Claude decide which businesses to recommend"
  - "how does Gemini decide which businesses to recommend"
  - "Claude Brave Search citations"
  - "Gemini Google Maps grounding"
  - "Google Knowledge Graph AI recommendations"
  - "Search Console generative AI report"
aioTargetQueries:
  - "How do Claude and Gemini decide which businesses to recommend compared to ChatGPT and Perplexity?"
  - "How does Claude decide what businesses or websites to recommend?"
  - "How does Gemini decide which businesses to recommend in answers?"
  - "Does getting cited in AI chatbots improve SEO rankings too?"
  - "Will Search Console show which buying-group seat saw my brand?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "how-chatgpt-and-perplexity-actually-decide-which-businesses-to-recommend"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Anthropic"
  - "Claude"
  - "Brave Search"
  - "Google"
  - "Gemini"
  - "Google Search"
  - "Google Maps"
  - "Google Knowledge Graph"
  - "Google Business Profile"
  - "Google Search Console"
  - "Google-Extended"
serviceTrack: "ai-visibility"
---
# How Claude and Gemini Decide Which Businesses to Recommend (Beyond ChatGPT and Perplexity)

Claude and Gemini decide which businesses to recommend by retrieving current sources, then naming the shops those sources can support. Claude searches the live web through Brave Search and can also read the files sitting in a buyer's workspace. Gemini grounds some answers in Google Search, then pulls Maps and Knowledge Graph facts when the question is local or about a known entity.

The ChatGPT and Perplexity mechanics live in [how ChatGPT and Perplexity actually decide which businesses to recommend](/blog/how-chatgpt-and-perplexity-actually-decide-which-businesses-to-recommend). That parent owns those two engines. This page stays on Anthropic Claude and Google Gemini: Brave and Google grounding, workspace context, Maps, and the Knowledge Graph.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I've built 600+ automations, with 500+ still live. I've spent 20,000+ hours architecting agentic systems, and that work has saved clients 35,000+ hours. I've been SEO certified since 2021, and I now run the same discipline on AEO, AIO, and GEO. None of those hours make Claude or Gemini name a shop. A current source those engines can actually retrieve might.

A buyer who asks Claude for a commercial HVAC shop, then asks Gemini the same question, can get two different shortlists on the same afternoon. That is not a mystery ranking formula. It is two retrieval stacks reading two different stores of facts. If you only tuned the site for one chat product, the other one can still skip you.

## Claude only names a shop after it can retrieve a current source

Claude recommends a business when it can point at a source that still describes that business. [Anthropic's web search help](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) says that when a question benefits from current information, Claude invokes a search tool, grounds the answer in live web content, and includes citations so the reader can check the sources. A shop that only exists as a memory in the model's training data is a weak candidate the moment hours, prices, or the service list have changed.

That is a different retrieval path from the engines on the parent page. Claude is not waiting on a directory submission, and it is not ranking a blue-link list for the buyer to scan. It is deciding whether the question needs a live lookup, fetching pages, and writing a shortlist with links the buyer can open.

[Anthropic's Trust Center subprocessor list](https://trust.anthropic.com/subprocessors) names Brave Search for web search on all products. The same list also names TurboPuffer and Parallel Web Systems for web search on products other than Claude for Government. For an owner, the practical fact is simpler: Claude's live recommendations ride a search index Anthropic does not own, and that index has to be able to find your pages.

If Brave cannot fetch the service page, the hours page, or a third-party write-up that still names you, Claude has less current material to cite. Training memory can still produce a name. A cited recommendation is a stronger claim, because the buyer can click through and see the same facts.

I treat that as a two-door problem. Door one is crawl access. Door two is a page that still matches the live business. A pretty homepage behind a bot wall fails door one. A live homepage that still lists last year's Saturday hours fails door two.

The same two doors show up on deleted pages. A shop takes down a seasonal offer, the URL starts returning a missing page, and Claude can still cite the old offer if the search index has not caught up. The live site is honest. The stored copy is late. I fix the stored copy before I rewrite the pitch.

### When Claude searches instead of answering from memory

[Anthropic's web search tool docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) say Claude searches when the request depends on information that is current, changing, or outside its training data. The examples include recent events, current prices, and information about specific organizations, people, or products that might have changed. A buyer asking who can fix a furnace this week is exactly that kind of request.

The same docs say Claude answers directly, without searching, when the request draws on stable knowledge, creative writing, or content already in the conversation. So one buyer can get a cited local shortlist, and another buyer can get a memory answer with no links. I never grade a missing citation from a single uncited reply.

Anthropic also lets API callers set `user_location` with a city, region, country, or timezone so search results can be localized. The consumer help page says Claude may use location inferred from the IP address when a request asks for localized results. A Traverse City plumber and a Detroit plumber can both be real, and Claude still has to know which city the buyer meant.

That location step is easy to miss in a prompt panel. If I test from Northern Michigan and the buyer is in Grand Rapids, I am not grading the same shortlist. I write the city into the prompt when the job is local, then I run it again with the city a real customer would type.

### Citations are the proof the buyer can check

Anthropic's consumer help says every web-search response includes citations, source links, and relevant quotes when appropriate. The API docs go further: each citation can carry the URL, the title, and a short quoted span from the source. If Claude names your shop and cites a directory that still has the old phone number, the buyer sees the mismatch in one click.

That is why I care more about the cited page than about a vague mention. A mention with no link can still send a curious buyer looking. A citation puts a specific URL in front of them. If that URL is a thin About page, a blocked PDF, or a review site with the wrong suite number, the recommendation leaks trust even when the name is right.

Claude can also fetch a URL the buyer pastes in. Anthropic calls that web fetch. A salesperson who drops your proposal link into Claude is asking the model to read that page, not to rediscover you from Brave. The page still has to load, and the facts on it still have to match the rest of the web.

I open every cited URL after a Claude test. I check the name, the city, the phone, the hours, and the service. If any of those five facts is stale, I treat the citation as a liability until the source is fixed. A named shop with a bad link is worse than a missing name, because the buyer now has a reason to bounce.

## How does Claude decide what businesses or websites to recommend?

**Claude decides by searching when the question needs current facts, reading the pages that come back, and naming the businesses those pages can support with citations.** It does not keep a public merchant score. It keeps a retrieval step, a reading step, and a citation step, and a shop that fails any of those three steps is easy to skip.

The reading step is where most owner mistakes show up. Claude is looking for a business that matches the job, the place, and the constraint the buyer named. "Who does commercial HVAC in Traverse City and can come this week" is three filters. A homepage that only says "quality service" fails the first filter even if the phone number is correct.

I watch four source types show up again and again in Claude shortlists:

- The business's own service, location, and hours pages, when they are specific.
- Independent reviews and local write-ups that repeat the same name, city, and trade.
- Directories and association pages that still list a working phone and URL.
- A page the buyer already pasted, or a file already sitting in the Claude project.

None of those sources is a paid slot. Anthropic's help page tells users to cross-reference cited sources and to use authoritative sources for critical decisions. A buyer who follows that advice will open the links. The pages behind those links are the recommendation.

### The shortlist is a reading problem, not a ranking contest

Claude can run more than one search in a single turn. The API docs say the search process can repeat throughout a request, and the final response cites the sources it used. So Claude may look up the trade, then the city, then a named shop, then a review page, before it writes the answer. A business that only appears on one thin page has fewer chances to survive that loop.

That loop also explains why a competitor with clearer third-party pages can win even when your site looks better to a human. Claude is reading for facts it can quote. A local news story that names the shop, the town, and the service gives it a quote. A slogan does not.

I keep the same standard on my own site. If a page cannot answer who, where, what, and how to reach the business in plain sentences, I do not expect Claude to invent those facts. I also do not expect a citation to a page Brave never stored.

A second search in the same turn can also change the shortlist. Claude might start with a broad "HVAC Traverse City" query, then search a named shop after the first results look thin. If your shop never appears in either result set, the later reading step never gets a chance to like your copy.

### What Claude will not do for a local owner

Claude will not call the shop, confirm Saturday hours, or drive past the building. It will repeat what the retrieved pages say, then cite those pages. If the pages disagree, the answer can hedge, pick one source, or name a competitor whose facts line up.

Claude also will not treat a Google Business Profile as its home index. Maps data can still appear if a retrieved page or a Maps URL carries it, but Claude's live web path is a search-and-cite path. Local owners who only polish the Maps listing and leave the website vague are feeding Gemini more than they are feeding Claude.

I still keep the Maps listing current, because buyers paste Maps links and because Gemini uses that record. I just do not pretend a polished profile replaces a service page Claude can quote. The two engines punish different kinds of vagueness.

### Domain allow lists can hide a public page

Anthropic's May 7, 2025 web search API post says organizations can set domain allow lists and block lists, and that administrators can allow or prohibit web search at the organization level. A Team or Enterprise buyer may be searching a smaller web than the public Claude chat. Your page can be live, indexed, and still invisible in that room.

That is another reason I ask owners which buyers they actually sell to. A consumer furnace call is a public Claude chat. A hospital procurement review may be a locked workspace with a short allow list. The public citation work still matters. It just is not the whole sale.

## Workspace files and memory change who Claude names

A Claude recommendation inside a company workspace is often a reading of private files first, and a web search second. [Anthropic's projects help](https://support.claude.com/en/articles/9517075-what-are-projects) says a project is a self-contained workspace with its own chat history and knowledge base. Uploaded documents become project knowledge that Claude uses across chats in that project. If a buyer uploaded last year's vendor PDF, that PDF can outrank a live website the buyer never opened.

That is the workspace-context mechanic the parent page does not cover. A public shortlist and a private shortlist can name different shops on the same afternoon. The public shortlist depends on Brave and the open web. The private shortlist depends on what the buying team already stored.

[Anthropic's memory help](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) says each project has its own memory, and Claude can also search earlier chats. A buyer who asked Claude about vendors in March can get March's shortlist echoed in November unless someone updates the project files. I tell owners to assume a serious buyer may already have a folder, not a blank chat.

Paid Claude plans can switch a large project to retrieval mode when the knowledge base approaches the context limit. Anthropic says that mode can expand project capacity by up to 10x, and that web search still works alongside project files. So Claude can quote a buyer's RFP and a public review page in the same answer, and the citations tell you which claim came from which side.

### Private shortlists beat public pages when the files are stale

I see this on B2B jobs more than on furnace calls. A procurement lead drops three proposals into a Claude project, asks which vendor fits the scope, and Claude answers from those three files. Your public site never entered the room. The recommendation is still a recommendation. It just never touched Brave.

That is also why a clean public citation strategy is not enough for enterprise work. If the buyer already has a packet, the packet wins. The public web still matters for the first discovery question, and for any follow-up where the buyer asks Claude to check a claim against live sources.

Team and Enterprise owners can also restrict web search. Anthropic's help page says web search is on by default for most new Team and Enterprise plans, and that owners can turn it off. A locked-down workspace may never search Brave at all. In that room, the uploaded files and the earlier chats are the whole evidence set.

### What an owner can still control in a private Claude room

You cannot edit a buyer's project. You can make the public packet easy to paste. A one-page capabilities sheet, a current service-area page, and a proposal PDF with the legal name, URL, and phone in the header all travel well. If Claude later searches the web to check a claim, those same facts need to exist on pages Brave can fetch.

I also keep the public name stable. If the proposal says one brand, the website says another, and a directory still shows the old LLC, Claude has three entities to reconcile. Workspace context makes that worse, because the private file and the public page can disagree in the same answer.

Anthropic's project help also says context is not shared across chats in a project unless the information is added to the project knowledge base. A buyer who pasted your URL into one chat has not automatically stored it for the next chat. The file has to live in the project if the team wants Claude to keep using it.

### Memory can freeze a March shortlist

Project memory is useful for the buyer and sticky for the vendor who lost in March. If Claude saved "we ruled out Shop A because they do not serve the county," that memory can come back in November even after Shop A added the county. The public site can be right. The project memory can still be old.

I cannot reach into that memory. I can make the current service area obvious on a page a buyer can re-upload, and I can make the same fact easy for a later web search to confirm. The repair is a current source, not a plea to the model.

## Gemini grounds some answers in Google Search, then cites what it used

Gemini recommends a business when a grounded answer can support that name with Google's own retrieval. [Google's Gemini Apps Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en) says some Gemini responses are grounded on Search results. That sentence is the whole consumer mechanic in one line. Some answers come from the model. Some answers look up Search, then write from what Search returned.

[Google's Gemini sources help](https://support.google.com/gemini/answer/14143489?hl=en) says Gemini Apps may show sources and related content, including public websites, uploaded files, or Workspace documents and emails if Workspace is connected. When sources exist, a Sources button appears at the bottom of the response or inline, and a side panel opens with the links. Google also says not every response includes sources. A missing Sources button is not proof Gemini ignored your site. It can mean that reply never grounded.

Deep Research is the heavier version of the same path. [Google's Deep Research help](https://support.google.com/gemini/answer/15719111?hl=en) says Gemini includes Google Search as a source by default, and that a user can add Gmail, Drive, uploaded files, or NotebookLM notebooks. A buyer building a vendor shortlist in Deep Research is running a Search-backed report, not a memory quiz. If Search cannot retrieve a current page about you, that report has less to cite.

Google also says a Deep Research report usually takes about 5 to 10 minutes because Gemini analyzes many sources. That is a buying-committee workflow, not a one-line chat. I test Deep Research separately from a normal Gemini reply, because the source set is wider and the report is easier to forward.

### Google Search grounding is a lookup, not a memory dump

[Google's Grounding with Google Search docs](https://aistudio.google.com/docs/google-search) describe the developer path in plain steps. The model decides whether a Google Search can improve the answer, writes one or more queries, reads the results, and returns text with citation annotations that tie spans of the answer to source URLs. The Gemini app does not expose that developer console to a shop owner. The public docs are still the clearest account of the lookup.

Those docs also say publishers can keep pages out of Gemini platform grounding by disallowing Google-Extended. [Google's October 30, 2026 Search Central post](https://developers.google.com/search/blog/2026/10/ai-training-control) says websites that specifically allow Google-Extended are eligible to appear in responses and receive clicks via grounding in Gemini Apps. Google-Extended is a robots.txt token. It is not a ranking trick, and it is not a substitute for a page Google can index.

I keep those controls separate in my head. Search Console's generative AI setting covers AI Overviews and AI Mode on Google Search. Google-Extended covers training and non-Search grounding in products such as the Gemini app. An owner who blocks the wrong control can disappear from one surface while still ranking on the other.

Google's crawler docs say Google-Extended does not have its own HTTP user agent. Googlebot and other Google crawlers record the token, and Google applies it later. Blocking Googlebot is a Search problem. Disallowing Google-Extended is a Gemini grounding and training problem. I check both lines in robots.txt before I blame the copy.

### Gemini can also read the buyer's own files

The sources help page is explicit that Gemini can cite uploaded files and connected Workspace content. A buyer who asks Gemini to compare vendors using a Drive folder is no longer asking a public Search question. The shortlist can come from the folder. Public pages still matter when the buyer asks Gemini to verify a claim, fill a gap, or research a category from scratch.

That is the Gemini version of Claude's workspace problem. Private context can hide a better public vendor. Public context can also correct a stale private file if the buyer lets Gemini search. I test both: one prompt with no files, and one prompt that looks like a real buying packet.

Deep Research makes that split obvious. Google Search is on by default, and the buyer can deselect it to stay inside Gmail or Drive. A report built only from the buyer's inbox will never see your new service page. A report that keeps Search on can.

## How does Gemini decide which businesses to recommend in answers?

**Gemini decides by grounding some answers in Google Search, adding Maps place data when the question is local, and using Knowledge Graph facts when the entity is already known.** The model still writes the sentences. The sources decide which businesses those sentences can honestly name.

A category question such as "best family dentist near me" is a local retrieval job. A brand question such as "is this clinic open Saturday" is an entity job. A comparison question such as "which of these three shops has weekend hours" can be both. Gemini's advantage is that Google already holds Search, Maps, and the Knowledge Graph in one company. The recommendation gets stronger when those three stores agree.

Google's [May 21, 2025 Search Central post](https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search) told site owners that Merchant Center and Business Profile information should stay up to date for Google's AI experiences on Search. The same advice carries into Gemini when Maps and Search are both in play. A Maps listing with current hours and a website with matching hours is one business. A Maps listing and a website that disagree are two stories.

I also watch for a grounded answer that names a shop and then cites a page that never mentions that shop. That is a reading failure, and it happens when the model stitches a Maps name to a Search page about the category. The owner still has to make the shop name, the city, and the service obvious on the pages Search can retrieve.

### Search supplies the pages, Maps supplies the place

Search grounding is how Gemini finds articles, service pages, and third-party write-ups. Maps grounding is how it finds a place record: address, hours, rating, reviews, and attributes. [Google's October 17, 2025 Maps grounding post](https://blog.google/innovation-and-ai/technology/developers-tools/grounding-google-maps-gemini-api/) says Maps provides structured facts such as addresses, hours, and user ratings, while Search provides descriptive context from across the web. Google also said the two tools together beat either tool alone in its internal evaluations.

[Google's Maps grounding docs](https://aistudio.google.com/docs/maps-grounding) say the Maps tool behaves like a Maps search, uses coordinates for "near me" questions, and can retrieve places, reviews, photos, addresses, and opening hours from a database of over 250 million places. The docs list the use case in owner language: recommend points of interest such as restaurants or shops, and answer geo-specific questions. That is a local recommendation engine sitting under the chat.

I still do not treat the Gemini app as identical to the Gemini API. The app decides when to ground, and Google does not publish a switch that forces every consumer reply to search. The API docs are the public mechanism. The app is the product buyers actually open.

The Maps docs also say local "near me" queries use the supplied coordinates, while specific or non-local queries are unlikely to be influenced by that explicit location. A buyer who types the shop name is asking an entity question. A buyer who types "near me" is asking a distance question. Those are different Gemini jobs, and they fail for different reasons.

### Entity facts keep Gemini from mixing up two shops

Google's [Knowledge Graph help](https://support.google.com/knowledgepanel/answer/9787176?hl=en) describes the Knowledge Graph as a database of billions of facts about people, places, and things. Knowledge panels appear when there is enough information on the open web. Businesses have special Business Profile panels, and Google tells owners to use Business Profile to create, claim, and suggest changes to those panels.

If Gemini cannot tell your shop from a similarly named shop in the next town, the recommendation can land on the wrong entity. Matching name, address, phone, and URL across the site, the Business Profile, and the major directories is how those facts stay attached to one business. Gemini's local and brand answers get easier when Google already knows which entity you are.

Google also says knowledge panels are created automatically, and that a panel can stop showing when the systems decide it is no longer the right display. I do not treat a missing panel as a ranking emergency. I treat a wrong address on a panel as an entity emergency, because Gemini can repeat that wrong address in a local answer.

## Maps and the Knowledge Graph set Gemini's local shortlist

Gemini's local shortlist is a Maps problem before it is a blog problem. [Google Business Profile help](https://support.google.com/business/answer/7091?hl=en) says local results on Maps and Search are mainly based on relevance, distance, and prominence. Relevance is how well the profile matches the search. Distance is how far the business is from the customer. Prominence is how well-known the business is, including links and reviews. Google also says there is no way to pay for a better local ranking.

Those three factors still matter when the buyer asks Gemini instead of opening Maps. A grounded local answer needs a place that matches the job, sits close enough, and looks like a real business other people already know. I wrote the broader profile checklist in [Google Business Profile in the AI era](/blog/google-business-profile-in-the-ai-era-what-still-matters). This page stays on how Gemini uses that record when it recommends a shop.

Google's profile help also says a new or recently verified profile can take up to 30 days to show up consistently. I do not promise a Gemini mention the week a listing goes live. I do make sure the listing, the site, and the phone number are ready before that window starts.

### Place properties are the local filters

Google's Maps grounding docs list place properties Gemini can use: opening hours, review insights, wheelchair access, parking, payment options, and a long list of attributes. A buyer who asks for a kid-friendly dinner spot is asking about properties, not about your slogan. If the profile never states the attribute, Gemini has to guess or skip you.

Hours are the filter that burns owners fastest. A Maps record that still shows winter hours in July will lose a "open now" question even if the website is right. Google's profile help says businesses with complete and accurate info are more likely to show up in local results, and that inaccurate info can keep a profile from showing for relevant searches. Gemini inherits that mess when it grounds on Maps.

Reviews sit in the same record. Google says more reviews and positive ratings can help local ranking, and Maps grounding can pull review insights into an answer. I do not chase a magic review count. I do make sure the reviews, the profile, and the site describe the same trade in the same city.

Attributes are the quiet filter. If the buyer asks for wheelchair access, curbside pickup, or weekend hours, Maps can answer from the place record. A website that mentions those facts in a photo caption and never in plain text is harder for Search grounding to quote. I put the attribute in a sentence a person can read.

### The Knowledge Graph is the identity layer under the listing

A Business Profile is the local panel. The Knowledge Graph is the wider fact store Google uses for people, places, and things. When those facts agree, Gemini can say the clinic name, the city, and the Saturday hours without mixing in a namesake. When they disagree, the answer can cite a directory that still has the old address.

Google says knowledge panels are created automatically when the open web has enough information, and that claimed panels can receive suggested changes from the official representative. That is maintenance, not a growth hack. I claim what can be claimed, keep the facts current, and leave the ranking system alone.

| Local signal | What Gemini can use it for | What a mismatch does |
| --- | --- | --- |
| Business Profile name, category, hours | Match the job and the "open now" filter | The shop drops out of a time-sensitive answer |
| Distance from the buyer | Rank nearby places for a "near me" ask | A farther shop with clearer facts can still win |
| Reviews and prominence | Support a "well-known" or "highly rated" claim | Thin or conflicting reviews weaken the shortlist |
| Website and third-party pages | Give Search grounding a page to cite | Maps can name you while Search cites someone else |
| Knowledge Graph / entity facts | Keep one business distinct from a namesake | The answer can attach the wrong address or URL |

The table is the weekly check I actually run. I do not need a new content calendar to see a Saturday-hours mismatch. I need the profile, the site, and one third-party page to say the same thing.

### Claude and Gemini fail local questions in different places

| Buyer question | Claude's likely path | Gemini's likely path |
| --- | --- | --- |
| Who does commercial HVAC in Traverse City? | Brave search, then cite pages that name the trade and city | Search grounding, plus Maps if the ask is local |
| Is this clinic open Saturday? | Fetch the hours page or a directory that still lists hours | Maps hours, then Search if the site disagrees |
| Compare these three vendors in our Drive folder | Read the uploaded files, search only if asked or needed | Read Workspace or uploads, Search if Deep Research keeps it on |
| Best shop near me right now | Localized web results if location is known | Maps distance, hours, and place properties |

I use that table when an owner says "AI recommended my competitor." I ask which engine, which question, and which cited URL. The repair is different for a Brave miss, a Maps hours miss, and a private-folder miss.

## A Claude or Gemini citation does not rewrite Google rankings

A citation is evidence that an engine retrieved a source. It is not a ranking coupon. Google's May 21, 2025 Search Central post said the underpinnings of classic Search carry across to AI Overviews and AI Mode, and that pages still have to meet Search technical requirements. Getting named in Claude does not send a ranking signal into Google. Getting named in Gemini does not either, unless the same underlying pages were already eligible to be retrieved.

The useful overlap is the page, not the citation. A service page that is crawlable, current, and specific can be retrieved by Brave for Claude, by Google Search for Gemini, and by Google Search for ordinary rankings. The citation is the receipt. The page is the asset.

Google's same May 2025 post also said clicks from results pages with AI Overviews can be higher quality, with people more likely to spend time on the site. That is a Search observation, not a Claude ranking gift. I still want the cited page to deserve the visit.

### Claude citations live outside Google's ranking systems

Claude's live path is Brave Search plus Anthropic's reading and citation step. Google does not watch that path and bump a URL because Claude linked it. If a Claude citation sends a buyer to your site, that visit is traffic. It is not a Search Console ranking event by itself.

I still want the cited page to be the page I would want a Google visitor to land on. Buyers click. If Claude cites a PDF with last year's price, the click still happens, and the buyer still leaves. The ranking systems never entered the story. The sale did.

A Claude mention with no click is still useful if the buyer later searches the shop name. That branded search can show up in ordinary Search Console. It still is not proof that Claude changed a Google ranking. It is proof that a person went looking.

### Gemini citations sit closer to Google, and they still are not a ranking switch

Gemini can ground on Google Search, so a page that Search can retrieve has a better chance of being cited. That is retrieval eligibility, not a bonus for having been cited last week. Google's October 30, 2026 post is clear that Google-Extended does not affect Search inclusion or ranking. The Gemini grounding control and the Search ranking system are different doors.

AI Overviews and AI Mode are Google Search features, and I keep their source-selection rules on [how Google decides which sources to cite in AI Overviews](/blog/how-google-decides-which-sources-to-cite-in-ai-overviews). Gemini Apps are a separate product. A Gemini citation can send a click. It does not rewrite the blue-link order for the same query.

I also do not treat a Gemini citation as proof the page will appear in an AI Overview. The app and Search share Google's index, and they still have separate products, separate controls, and separate reports. An owner who sees a Gemini Sources link and then looks for that URL in the Overview report is mixing two surfaces.

## Search Console still cannot name the buying-group seat

Search Console will not tell you which person on a buying committee saw your brand. [Google's generative AI performance report help](https://support.google.com/webmasters/answer/16984139?hl=en) says the report covers AI Overviews and AI Mode on Google Search, and that it does not include data from the Gemini app or other non-Search Google products. The dimensions are pages, countries, devices, and dates. There is no buyer name, no job title, and no seat on a committee.

[Google's June 3, 2026 Search Central post](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) introduced those reports, and the help page says they rolled out to all properties worldwide as of August 31, 2026. That is useful measurement for Google Search AI features. It is not a Claude report, and it is not a Gemini Apps report.

The help page also says Search Console does not include Search Labs experiments. A buyer poking at an experimental Google surface is outside that report too. I keep the measurement map small on purpose. If the product is not in the report, I do not invent a row for it.

### What the report can show, and what it hides

The report can show impressions, and the current help page also lists clicks and CTR, for links shown in those Search generative AI features. It can group that data by page, country, device, and date. If the property has too few generative AI impressions, the report may not appear. Google also notes that excluding the site from Search generative AI features can keep the report empty.

What it hides is the buying group. A CFO, an ops lead, and a founder can all ask Gemini about vendors. Search Console will not split those three people. Claude will not send Anthropic's citation log into Search Console either. I track those engines with a frozen prompt panel, which I laid out in [how to track when AI tools cite or recommend your business](/blog/how-to-track-when-ai-tools-cite-or-recommend-your-business).

Country and device splits can still help a local owner. If generative AI impressions are coming from the wrong state, the Search surface may be matching the wrong geography. That still does not name the person. It only tells you where the Search impression happened.

### How I measure Claude and Gemini without a fake dashboard

I pick the buyer questions that matter, run them in Claude and in Gemini, and write down three things: whether the brand was named, whether a URL was cited, and whether the cited facts were current. Then I open Search Console for the Google Search side only. Mixing those numbers into one "AI rank" is how owners fool themselves.

| Surface | What you can measure | What you cannot measure |
| --- | --- | --- |
| Claude chat | Named or not, cited URL, cited facts | A public impression count from Anthropic |
| Gemini app | Named or not, Sources panel links, cited facts | Search Console rows for Gemini Apps |
| Google AI Overviews and AI Mode | Search Console generative AI impressions and clicks | Which employee on a buying team saw the brand |
| Ordinary Google Search | Queries, pages, clicks, countries, devices | A Claude or Gemini recommendation |

That split keeps the work honest. Search Console is the Google Search instrument. A prompt panel is the Claude and Gemini instrument. Neither one names the person who asked.

I also keep a notes column for the cited URL. A named brand with no URL is a weaker event than a named brand with a current citation. A citation to a stale directory is a repair ticket, even if the brand name looks like a win.

## What to check this week on Claude and Gemini

The useful check is a short retrieval audit, not a new slogan. I run the same buyer question in Claude and in Gemini, then I open every cited URL. If the hours, phone, city, or service on that URL disagree with the live business, I fix the source before I write another page.

Here is the checklist I use on a local or regional shop:

- Ask Claude and Gemini the same three buyer questions, with web search available.
- Write down every named business and every cited URL.
- Open the cited pages and confirm name, city, phone, hours, and service.
- Check that Brave-facing pages load without a bot wall, and that Googlebot can fetch the same URLs.
- Confirm the Business Profile hours match the website hours.
- Confirm Google-Extended is not accidentally blocking Gemini Apps grounding if you want those citations.
- Re-run the same prompts after the source fixes, and keep the before-and-after notes.

I also check one private-context prompt. I upload a simple vendor sheet, ask Claude or Gemini to compare the shops on that sheet, and see whether the public pages can still correct a stale fact. That is the workspace test. Most owners never run it, and that is why a public citation win can still lose a real buying room.

### The source fix comes before the next article

If Claude cites a directory with the old suite number, the next article will not save the recommendation. If Gemini names a competitor because their Maps hours are current and yours are not, another blog post is the wrong repair. I fix the retrieved source first. Then I write.

The same rule applies to entity mix-ups. If two shops share a name, I make the city, the URL, and the legal name obvious on the pages Claude and Gemini actually cite. I do not try to out-publish a namesake with vague brand copy.

A bot wall is the other silent fail. The page can look perfect in a browser and still refuse Brave or Googlebot. I check the fetch before I rewrite the headline. A blocked page cannot be cited, no matter how good the sentences are.

### One prompt panel, two engines, no blended score

I keep Claude and Gemini on separate rows. Claude's miss is often a Brave retrieval miss or a workspace-file miss. Gemini's miss is often a Search grounding miss, a Maps mismatch, or an entity mix-up. A blended score hides the repair. Separate rows tell me which door failed.

After the source fixes, I wait for the engines to retrieve the new pages, then I run the panel again. A same-day miss can still be a crawl delay. A week-later miss with current sources is a selection problem, and that is when I look at third-party proof and entity clarity.

I also rerun Deep Research on Gemini when the buyer is a committee, not a walk-in. A normal chat can skip Search. A Deep Research report keeps Search on unless the buyer turns it off. Those are two different Gemini tests, and I do not average them.

### What I write down after each prompt

- Engine and date.
- Exact prompt, including city if the job is local.
- Whether the brand was named.
- Every cited URL.
- Whether the cited facts matched the live business.
- Whether the reply had sources at all.

That six-line note is enough to see a pattern after a few weeks. It is also enough to stop an owner from celebrating a name that came with a stale citation.

### Recheck the same three questions after the source fix

I wait until the live page, the Business Profile, and the cited directory all say the same hours and phone. Then I rerun the same three buyer questions in Claude and in Gemini. If the cited URL is still the old directory, the engine has not retrieved the repair yet. If the cited URL is current and the hours are still wrong, the page itself is still the problem.

I also rerun one branded question, such as the shop name plus the city. A category miss and a branded miss are different repairs. A branded miss usually means the entity facts are messy. A category miss usually means the service page or the Maps record never entered the retrieval set.

The last check is the click. I open the cited page the way a buyer would, on a phone, and I look for the same facts the answer used. If the answer said Saturday hours and the page hides those hours behind a tab, the citation is weaker than it looks. The buyer should be able to confirm the recommendation in one screen.

I keep that phone check because a desktop preview can hide a cookie wall, a blocked fetch, or a hours block that only appears after a tap. Claude and Gemini both cite pages a buyer will open. If the buyer cannot confirm the fact, the recommendation is unfinished even when the brand name is right.

After that pass I file the notes with the date and the engine. Next week's panel uses the same prompts, so I can see whether the repair actually changed the cited URL.

If the cited URL changed and the facts now match, I leave the copy alone. If the cited URL changed and the facts still disagree, I fix the new source the same day.

## Frequently Asked Questions

### How does Perplexity decide which sources to use?

**Perplexity retrieves live sources for the question, then cites the pages it used in the answer.** That retrieval path is covered on the parent page for this spoke, so I do not rebuild it here. For Claude and Gemini, the useful contrast is the index: Claude's live web path rides Brave Search, and Gemini's grounded path rides Google Search, Maps, and the Knowledge Graph. If you are grading a Perplexity miss, use the parent. If you are grading a Claude or Gemini miss, open the cited URL on this page's checklist.

### How does ChatGPT decide which websites to mention or recommend?

**ChatGPT mentions or recommends a site when its training memory or a live search result can support that name.** The parent page owns that two-path mechanic. Claude's live recommendations depend on a Brave-backed search and citation step, and Gemini's grounded recommendations depend on Google Search plus Maps when the question is local. I keep those engines on separate rows so a ChatGPT win does not hide a Claude miss.

### What proof does a brand need before ChatGPT concentrates recommendations on it?

**A brand needs matching facts on pages an engine can retrieve, plus third-party pages that repeat the same name, place, and offer.** ChatGPT's proof bar is on the parent page. Claude and Gemini apply the same practical test in their own indexes: if the retrieved pages disagree, the shortlist gets shaky. The proof is the matching sources, not a slogan on the homepage.

### Why does ChatGPT recommend one brand and ignore the rest?

**ChatGPT concentrates on a brand when the retrieved evidence for that brand is clearer than the evidence for the others.** I leave the ChatGPT selection story on the parent page. On this page, Claude skips a shop when Brave cannot support a current citation, and Gemini skips a shop when Search, Maps, or the entity facts do not line up. The ignored brand is usually missing a current source, not missing a secret prompt.

### Does ranking on Google page one get a brand named in ChatGPT?

**A Google page-one ranking does not automatically put a brand in a ChatGPT answer.** ChatGPT's retrieval path is not Google's ranking page, which the parent post already covers. Gemini is closer to Google because some Gemini answers are grounded on Search results, and even then a ranking is eligibility, not a guaranteed name in the reply. Claude can still cite a page that never ranked on Google if Brave retrieved it.

### How do I track when ChatGPT or Perplexity mentions my brand?

**You track those mentions with a frozen prompt panel, because neither engine gives owners a complete public citation feed.** I use the same panel for Claude and Gemini: same questions, named or not, cited URL, and whether the facts were current. Search Console only covers Google Search features, including AI Overviews and AI Mode, and it does not report Gemini Apps or Claude. A blended "AI mentions" number hides which engine actually failed.

### How do I get my business to appear when people use ChatGPT for local recommendations?

**Local ChatGPT recommendations need current place facts and pages ChatGPT can retrieve, which the parent cluster already covers.** For Gemini, the local path is Maps plus Search: current Business Profile hours, matching website facts, and pages Google can ground. For Claude, the local path is a Brave-retrievable page that states the city, the trade, and the hours in plain sentences. I test the local prompt with the city written in, because "near me" and a named town are different jobs.

### Does Perplexity use Google's index to find sources?

**Perplexity uses its own retrieval path, and the parent page is the place for that mechanic.** Gemini is the engine on this page that is built on Google Search grounding. Claude's live web search is tied to Brave Search on Anthropic's subprocessor list, so a Google ranking is not the Claude retrieval door. If Gemini cannot find the page, I check Google indexing and Google-Extended before I rewrite the copy.

### How does Google decide which sources to cite in AI Overviews?

**Google cites AI Overview sources from indexed, snippet-eligible pages retrieved through core Search systems.** That Search feature is a different product from the Gemini app, even though both can use Google's index. I keep the Overview selection rules on the dedicated AI Overviews source page, and I keep Gemini Apps grounding, Maps, and Google-Extended on this Claude and Gemini spoke. Search Console can report Overview impressions. It still will not report a Gemini Apps citation.

## Get the weekly Claude and Gemini notes

I send one email a week with one AI visibility check from the work I actually run, including the Claude and Gemini retrieval misses that never show up in Search Console. No recycled news roundups. Just the prompts, the cited URLs, and the source fixes that changed the next answer.

You can join the list on the [contact page](/contact), and every new post also publishes to the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next Claude and Gemini check in your inbox, sign up on that page.
