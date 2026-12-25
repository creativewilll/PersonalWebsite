---
title: "How Redirect Chains Make AI Cite the Wrong Service Page"
slug: "redirect-chains-make-ai-cite-wrong-page"
date: "2026-11-10"
lastModified: "2026-11-10"
author: "William Spurlock"
readingTime: 32
categories:
  - "AI Visibility"
  - "Schema, Structured Data & Entity SEO for AI"
tags:
  - "redirect chains"
  - "wrong service page"
  - "AI citations"
  - "canonical URL"
  - "ChatGPT Search"
  - "Google AI Overviews"
  - "HTTP redirects"
featured: false
draft: false
excerpt: "Redirect chains send crawlers through leftover hops until ChatGPT and AI Overviews quote the wrong service page. Flatten each hop to the live URL that sells."
coverImage: "/images/blog/redirect-chains-make-ai-cite-wrong-page.png"
coverImageAlt: "A glowing amber chain hops across three stone platforms toward a closed dark door, while a lit workshop doorway sits off the path to the left."
seoTitle: "Redirect Chains Cite Wrong Pages | William Spurlock"
seoDescription: "Redirect chains make ChatGPT and Google AI Overviews cite the wrong service page. Flatten leftover hops so the live URL that sells the work is what AI quotes."
seoKeywords:
  - "redirect chains AI citations"
  - "ChatGPT cites wrong service page"
  - "Google AI Overviews wrong URL"
  - "301 redirect chain"
  - "canonical URL after redirects"
  - "flatten redirect hops"
  - "OAI-SearchBot redirects"
aioTargetQueries:
  - "How do redirect chains cause ChatGPT and Google AI Overviews to cite the wrong service page?"
  - "Does Google require special schema for AI Overviews?"
  - "Does an orphan page fail an entity relationship?"
  - "Does JavaScript-added Organization markup fail an entity SEO audit?"
  - "Does Google publish a maximum number of internal links per page?"
  - "How do I test a service URL so AI cites the page that actually sells the work?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "llms-txt-robots-txt-and-ai-crawlers-who-should-read-your-site"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Google Search"
  - "Google AI Overviews"
  - "Google AI Mode"
  - "Google Search Console"
  - "Googlebot"
  - "ChatGPT"
  - "OAI-SearchBot"
  - "OpenAI"
serviceTrack: "ai-visibility"
---
# How Redirect Chains Make AI Cite the Wrong Service Page

Redirect chains make ChatGPT and Google AI Overviews cite the wrong service page when a crawler follows leftover hops and lands on a surviving URL that no longer sells the work. The answer an owner needs is simple: every old service URL should take one permanent hop to the live page that still does that job, and that last page should return 200 with the offer in the HTML.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I've built 600+ automations, with 500+ live, spent 20,000+ hours architecting agentic systems, and saved clients 35,000+ hours. I've been SEO-certified since 2021, and I now run that same work as AEO, AIO, and GEO.

Who is allowed to read the site is a different job from where a hop actually lands. I covered crawler access in [llms.txt, robots.txt, and AI crawlers](/blog/llms-txt-robots-txt-and-ai-crawlers-who-should-read-your-site). This piece stays on the live site you already have: the hop chains that send a permitted crawler to the wrong surviving page.

A shop owner usually notices the problem in the answer, not in the server log. ChatGPT names the business and links the homepage. An AI Overview talks about drain cleaning and cites a general plumbing URL. The service page is live, the copy is fine, and the citation still points at the wrong surviving address.

## A live site grows hop chains one leftover rule at a time

A redirect chain is a stack of hops. The first URL does not serve the page. It points at a second URL, and that second URL points at a third, until something finally returns the HTML. Most shops never sat down and designed that stack. They added one rule for HTTPS, another for www, another when a service slug changed, and the old rules stayed in place.

That's how a drain-cleaning URL from 2022 can still be the address printed on a truck, sitting in a directory listing, and stored in an old citation. A person who clicks it may bounce through three hops and still see the right page. A crawler that stops early, times out, or treats a middle hop as the destination can quote a different page, or quote nothing useful at all.

[Google's site-move guide, last updated August 20, 2026](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), tells owners to avoid chaining redirects. Googlebot can follow up to 10 hops, and Google still advises sending the old URL straight to the final destination. If a direct hop is not possible, Google says to keep the chain low, ideally no more than 3 and fewer than 5, because extra hops add delay and not every user agent handles a long chain.

The live-site problem is quieter than a full rebuild. The headings can stay. The service copy can stay. The chain still grows every time someone adds a new rule on top of an old one and never deletes the leftover.

I see this most often on sites that have been "working" for years. The owner can still open the old URL in Chrome and land on the service page, so nobody files a ticket. The hop stack is invisible until an AI answer cites the middle URL, the homepage, or a neighboring service that happened to be the last 200.

### HTTP, HTTPS, www, and the path rename

Four ordinary changes create most of the chains I see on operator sites. First the shop moves from HTTP to HTTPS. Then it picks www or drops www. Then a service page moves from `/services/drains` to `/drain-cleaning`. Then a plugin or host adds its own slash rule, so `/drain-cleaning` hops to `/drain-cleaning/`.

Each change can be correct on its own. Stacked together, the printed URL now walks HTTP, then HTTPS, then www, then the new path, then the slash. The owner still thinks the old address "works" because a browser eventually shows the service page. The crawler had to survive every hop to get there.

A fifth leftover shows up after a host or CDN swap. The old host rule still fires, then the new host adds its own HTTPS rule, then the CMS adds a trailing-slash rule. Nobody on the team thinks of that as a migration. The printed URL still walks three systems that were never mapped together.

| Hop the owner added | What the next hop often does | What a crawler can keep instead |
| --- | --- | --- |
| HTTP URL on a truck or directory | Sends the visitor to HTTPS | The HTTP URL stays in old citations |
| HTTPS without www | Sends the visitor to www, or the reverse | Two hostnames compete as the "real" page |
| Old service slug | Sends the visitor to a renamed path | The old slug still looks like the service URL |
| Missing or extra trailing slash | Sends the visitor through one more hop | The slash form and the bare form both linger |
| Temporary 302 left in place | Sends the visitor on, but does not lock the new URL as canonical | Search can keep showing the old URL |
| Host or CDN swap on top of old rules | Sends the visitor through the old host, then the new host | The first host in the chain is still the cited address |

### The chain nobody meant to keep

The dangerous part is the middle URL. After the rename, `/services/drains` may hop to `/drain-cleaning`, and `/drain-cleaning` may hop again because a later slash rule or host rule still fires. Nobody on the team talks about `/drain-cleaning` as a redirect. They talk about it as the live page. The server disagrees.

I treat every URL that returns a 3xx as unfinished until I see the 200. If the "live" service URL still hops, it is not the surviving page yet. AI systems that cite a URL need a page that actually holds the offer, the city, the price language, and the business name on that response.

A middle hop can also be a page that used to be real. Last year's promo URL, a campaign path, or a booking thank-you can sit in the stack and still return a 200 if someone later turned the redirect off on that one path. Then the chain does not fail. It succeeds on the wrong page, which is worse for a citation.

### Why leftover rules survive on a live site

Redirect rules live in more than one place. A host panel can hold one map. A CMS plugin can hold another. A CDN can add a third. Each tool thinks it owns the hop. The live site then walks whichever rule fires first, then whichever rule fires next.

That's why a one-time "we fixed the redirects" pass goes stale. A later plugin update can reintroduce a slash hop. A later HTTPS toggle can put HTTP back at the front of the chain. I recheck the printed URLs after any of those changes, because the chain grows in the gaps between tools.

A printed URL is any address that still lives off the site. The truck wrap, the invoice footer, the chamber listing, and the Google Business Profile can all store a different leftover. If I only test the pretty URL from the current nav, I miss the address a crawler is still being handed.

The same leftover can hide in an old PDF, a YouTube description, or a citation from last year's directory cleanup. Those addresses keep sending people and bots into the first hop. I add them to the log when I find them, because the live nav is not the only door into the chain.

## How do redirect chains cause ChatGPT and Google AI Overviews to cite the wrong service page?

**Redirect chains cause ChatGPT and Google AI Overviews to cite the wrong service page when the hop stack ends on a different surviving URL than the offer the answer is talking about.** Google builds AI Overviews from pages in its Search index, then cites the pages that support the response. If the indexed survivor is the homepage, an old city page, or a neighboring service, the citation follows that survivor.

[Google's December 10, 2026 note on attribution in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality) says AI Overviews and AI Mode link to web pages that support the information in the response. The first step is ranked results from the Google Search index. The model then cites the pages that corroborate the answer. A chain that changes which URL survives changes which page is even eligible to be that supporting link.

ChatGPT Search has its own crawler. [OpenAI's crawler overview](https://developers.openai.com/api/docs/bots) says `OAI-SearchBot` is used to surface websites in ChatGPT search features, and sites opted out of that bot will not be shown in ChatGPT search answers. OpenAI does not publish a 10-hop cap the way Google does. I still flatten the chain, because a hop that dies on a blocked host, a login wall, or the wrong offer is a failed fetch either way.

The two products can even disagree with each other after the same chain. Google may settle on one canonical survivor. ChatGPT may fetch the printed URL, follow as far as it follows, and cite whatever page it actually received. The owner then sees one wrong URL in an Overview and a different wrong URL in ChatGPT, and both traces lead back to the same leftover hops.

### The old service URL still sits in the citation

Old URLs do not vanish the week you add a redirect. Trucks, invoices, chamber listings, and earlier AI answers keep repeating the address people already know. [Google's redirect documentation, last updated November 16, 2026](https://developers.google.com/search/docs/crawling-indexing/301-redirects), says Google keeps track of both the redirect source and the redirect target, and one of those URLs becomes the canonical. Alternate names can still appear when a query hints that the searcher trusts the old URL more.

That's useful when the hop is one clean permanent move to the same offer. It turns messy when the old URL walks through two or three leftovers and the canonical Google picks is not the service page you meant. An AI Overview can then cite a URL whose visible copy is a different job, a different city, or a generic "we moved" stub.

Earlier AI answers also freeze the old address. A buyer who asked last spring may have saved a ChatGPT reply that still links the 2022 slug. The next buyer asks a similar question, the crawler follows that old slug, and the chain decides which page gets quoted this time. Flattening the hop is how you stop yesterday's citation from teaching today's crawler the wrong survivor.

### The surviving page is a different offer

The wrong-page failure is concrete. A buyer asks ChatGPT for emergency drain cleaning in Traverse City. The old `/emergency-plumber` URL hops to `/plumbing`, then hops again to the homepage because someone used the homepage as a catch-all. The answer talks about drain cleaning and cites the homepage, or cites a general plumbing page that never mentions emergency drain work.

[Google's site-move guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) warns against redirecting many old URLs to one irrelevant destination such as the homepage, because that can confuse users and may be treated as a soft 404. If you consolidated several old pages into one real service page, pointing those old URLs at that consolidated page is a different move. The homepage dump is the one that makes AI quote a page that does not sell the job.

A neighboring city page is the other common miss. The old `/ac-repair-traverse-city` URL hops to a statewide AC page, then hops to `/ac-repair-cadillac` because a later geo rule guessed the visitor's town. The answer can still talk about Traverse City while the cited page sells the job in another town. The buyer sees a mismatch. The crawler did what the chain told it to do.

| What the buyer asked | Hop chain on the live site | URL the answer can cite | What the cited page actually sells |
| --- | --- | --- | --- |
| Emergency drain cleaning | Old emergency URL to general plumbing to homepage | Homepage | The brand, not the emergency job |
| Water heater replacement | Old heater URL to a 2023 promo path to the current heater page | Current heater page, after extra hops | The right job, reached the slow way |
| Same-day AC repair | Old AC URL to a city page for a different town | The other city's page | A real offer in the wrong place |
| Drain cleaning after a slug rename | Old slug straight to the live drain page | Live drain page | The job the buyer asked for |
| Frozen pipe repair | Old winter URL to a blog post, then to the homepage | Homepage or the blog post | Advice or the brand, not the repair page |

### What the buyer sees after the wrong citation

The buyer does not debug hops. They tap the cited URL and expect the job they asked about. If they land on the homepage, they have to hunt. If they land on a different city's page, they may call the wrong crew or bounce. If the chain dies on a 403 or a login wall, the citation looks broken even though the real service page is fine.

That's the business cost of a leftover hop. The answer can still mention your name and still send the person to a page that does not sell the work. I treat a wrong surviving URL as a lost lead path, not as a tidy technical leftover.

The owner often hears about it from a customer, not from Search Console. Someone says ChatGPT sent them to the homepage, or to a city page for a town you do not serve. That complaint is the hop log in plain language. I ask which URL they tapped, then I follow that exact address.

## Permanent hops, temporary hops, and the URL Google keeps

Google Search uses the redirect type as a signal about which URL should be canonical. A permanent hop tells Search to show the new target. A temporary hop tells Search it can keep showing the source page. On a live service site, a leftover 302 on a page you already renamed is how the old URL stays in play while the new URL never fully takes over.

[Google's redirect overview, last updated November 16, 2026](https://developers.google.com/search/docs/crawling-indexing/301-redirects), is direct about the split. Permanent redirects show the new target in search results. Temporary redirects show the source page. Server-side redirects have the highest chance of being interpreted correctly. Google recommends a permanent server-side redirect whenever you need to change the URL Search shows.

[Google's HTTP status documentation, last updated February 4, 2026](https://developers.google.com/search/docs/crawling-indexing/http-network-errors), adds the crawl detail that matters for chains. By default, Google's crawlers follow up to 10 redirect hops. Content from the redirecting URL is ignored, and the final target URL's content is processed instead. A 301 is a strong signal that the target should be processed. A 302 is a weak signal. If the crawler does not receive content within 10 hops, Search Console shows a redirect error.

A chain can mix types, which makes the canonical even harder to read. An old HTTP URL may 301 to HTTPS, then 302 to a campaign path, then 301 again to the service page. Search now has a permanent signal, a temporary signal, and a second permanent signal on the same walk. I collapse that to one permanent hop so the signal matches the finished move.

### What each status tells Search

Use the status that matches the real move. If the drain page moved for good, send a 301 or 308 to the live drain page. If a service is down for a weekend and you want the old URL to stay in results, a temporary hop to a short status page is the honest signal. Leaving a 302 on a rename you finished last spring keeps the old URL looking current.

| Status | Google's default handling | What I use it for on a live service site |
| --- | --- | --- |
| 301 or 308 | Follow the hop. Strong signal that the target should be processed. | A finished rename, host cleanup, or HTTPS move |
| 302, 303, or 307 | Follow the hop. Weak signal that the target should be processed. | A short outage, not a finished rename |
| 200 on the final URL | Consider the content for indexing | The service page that should be cited |
| 404 or 410 | Do not use the content. Drop the URL over time. | A retired offer with no replacement page |
| Chain longer than the crawler will follow | Redirect error. No final content. | A stack that needs to collapse to one hop |

### Canonical hints have to agree with the last hop

A redirect is one canonical signal. The `rel="canonical"` tag on the surviving page is another. [Google's canonicalization page, last updated August 20, 2026](https://developers.google.com/search/docs/crawling-indexing/canonicalization), lists redirects, HTTPS, sitemap presence, and canonical annotations among the factors, and it says a canonical preference is a hint, not a rule. If the last hop lands on `/drain-cleaning` and that page's canonical tag still points at `/services/drains`, you have asked Search to prefer a URL that no longer serves the page.

I check three strings on every money page: the URL that returns 200, the canonical tag on that response, and the URL in the sitemap. When those three disagree, a chain is usually hiding in the gap. Schema and entity work sit on top of that agreement. I keep the type catalog in [schema, structured data, and entity SEO](/blog/schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility), and I only trust that markup after the surviving URL is the page I meant to cite.

The sitemap is the quiet third vote. If the sitemap still lists the old slug, Search keeps discovering a hop URL. If the sitemap lists both the hop and the survivor, you have asked Search to keep two addresses for one job. After I flatten a chain, the sitemap lists the 200 URL once.

### Client-side hops are a last resort

Google documents `meta refresh` and JavaScript location hops, and it ranks server-side redirects as the method it is most likely to interpret correctly. Google also says rendering can fail, which means a JavaScript hop may never be seen. I only use those client-side hops when the host cannot send a real 301 or 308.

On a live service site, a plugin that "redirects" by loading a page and then sending the browser somewhere else is how a crawler can keep the first URL and miss the destination. I replace that with a server hop. The buyer still arrives. The crawler gets a status it can follow without waiting on a script.

## The page that returns 200 is the page AI can quote

AI systems quote pages they can fetch and read. A hop URL is a pointer. Google's crawler documentation says content from the redirecting URL is ignored. So the copy, the service name, the city, and the proof have to live on the URL that finally returns 200. If that last page is thin, generic, or about a different job, the citation can still be "your site" while the quoted facts belong to the wrong offer.

[Google's December 2, 2026 guide to generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says a page must be indexed and eligible to show in Search with a snippet, and the site must be included in Search generative AI features in Search Console. Meeting those requirements still does not guarantee a citation. It does mean the surviving URL has to be a real page Search can use.

The surviving page also has to be the page a person can use. If the 200 shows the job name, the area served, the next step, and a plain sentence about the work, an answer engine has something to quote. If the 200 is a thin stub that says the page moved, the citation has almost nothing to stand on.

### Google ignores the hop and reads the last response

This is the part owners miss when a browser "gets there eventually." The hop can succeed for a person and still fail as a citation source, because Search is not quoting the 301. It is quoting whatever content arrived on the final URL. If hop three returns the homepage, the homepage is the content. If hop three returns a 200 with a cookie wall and no service copy, that thin response is the content.

Google also notes that specific products can use different hop limits, and that Google Inspection Tools do not follow redirects. A green URL Inspection result on the final URL does not prove the old printed URL still walks a clean path. I follow the old URL myself and write down every hop.

A 200 is also not proof by itself. OpenAI's landing-page guidance says a successful HTTP response does not confirm that the content loaded. I read the body. If the H1 is missing, if the service sentence is missing, or if the response is a challenge page, the hop did not finish even though the status looks fine.

### When the last hop is the homepage

A homepage can be the right survivor for a retired brand URL. It is the wrong survivor for a service URL that still has a live replacement. If `/drain-cleaning` exists and returns 200, the old drain URL should land there. Sending it home makes the citation talk about the company in general while the buyer asked about one job.

The same rule applies to a contact page, a booking widget host, or a campaign path that later hops to `/`. Those can be valid for a form. They are weak citation targets for a service question. I want the last 200 to show the job name in the H1, the area served, and a plain sentence a buyer could read out loud.

Homepage dumps also hide which offer died. If five old service URLs all hop home, Search and the owner both lose the map of what moved where. I keep a row for each old job, even when two old pages now share one live survivor. The survivor still has to be a service page, not the front door.

### What the surviving service page has to show

I look for four things on the last 200. The H1 names the job. The first screen says who the work is for and where you do it. The page names the business the same way the rest of the site does. The next step is obvious, whether that is a call, a form, or a booking path.

If any of those four is missing, a correct hop can still produce a weak citation. Flattening the chain gets the crawler to the right door. The page behind that door still has to sell the work in plain language.

## How do I test a service URL so AI cites the page that actually sells the work?

**Test the exact URL a buyer, directory, or old citation still uses, follow every hop, and confirm the last response is a 200 on the service page that sells that job.** A homepage that loads in your browser does not prove the printed service URL still lands on the right offer. Write down each status, each host, and the H1 on the final page.

I run this check on the live site, with the URLs that already exist. I start with the addresses on the truck, the Google Business Profile, the top directory listings, and any URL an AI answer has already cited. Then I follow each one until it stops hopping.

[OpenAI's help page for crawler access on ad landing pages, updated in December 2026](https://help.openai.com/en/articles/20001243-allowing-openai-web-crawlers-to-access-your-ad-landing-pages), tells advertisers to open the complete URL, follow the redirects, and confirm the final page shows the product or service. It also says to check each host involved in a redirect, including subdomains and third-party destinations. That same hop check is the right test for a service page you want ChatGPT to cite.

I test the ugly versions on purpose. HTTP and HTTPS. www and non-www. Slash and no slash. The URL with an old tracking tag if a directory still uses it. A chain that looks clean on the pretty URL can still fire on the printed one.

I also test from a logged-out request, not from a browser that already stored the last hop. A cached redirect can make a chain look shorter than it is. The crawler does not inherit your browser history. I want the first response a stranger, or a bot, would get.

### The hop log I write before I change a rule

I keep the log boring on purpose. One row per starting URL. One column per hop. The last column is the H1 and the first sentence of the surviving page. If the H1 does not name the job the starting URL promised, the chain is citing the wrong page even if every hop returns a polite 3xx.

1. List every public URL that still names a service: old slugs, HTTP versions, www and non-www, slash and no-slash.
2. Request each URL and record status, `Location` header, and host.
3. Repeat until a response is not a redirect.
4. Confirm the final status is 200, not 404, not a login wall, and not a challenge page.
5. Read the final H1 and the first service sentence. They should match the job the starting URL named.
6. Confirm the canonical tag and the sitemap entry use that same final URL.
7. Confirm robots.txt on every host in the chain still allows the search crawlers you want.
8. Recheck the same starting URLs after any host, CDN, or plugin change.

I also paste one cited URL from a recent ChatGPT or AI Overview answer into the same log. If the answer already cites a hop, that row is the first fix. There is no point flattening unused slugs while the URL buyers are actually tapping still walks three leftovers.

### What a pass looks like on a live service page

A pass is one permanent hop, or zero hops, from the old URL to the live service page. The live page returns 200. The H1 names the job. The canonical tag matches the address bar. The sitemap lists that same URL once. Search Console's generative AI pages view, which groups by the final URL after redirects, should start showing that survivor rather than a leftover hop.

| Check | Pass | Fail |
| --- | --- | --- |
| Hop count from the printed URL | 0 or 1 | 2 or more leftovers still firing |
| Final status | 200 | Another 3xx, 404, 403, or a challenge |
| Final H1 | Names the same job as the old URL | Names a different job, a city, or the brand only |
| Canonical tag | Matches the final 200 URL | Points at an old hop or a different host |
| Sitemap | Lists the final 200 URL once | Lists a hop URL or omits the survivor |
| Host rules | Every host in the chain allows the search crawler | A later host blocks the bot after the first hop |
| Body on the final 200 | Job, area, and business name are in the HTML | Challenge, login wall, or empty stub |

### Where owners usually start the test from the wrong URL

The homepage is the wrong starting point. It often returns 200 with no hops, so the test looks clean while every service URL is still chained. I start from the addresses that already live off the site: the truck, the profile, the directories, the invoices, and the citations.

I also skip the CMS preview URL. Preview hosts and staging paths are not what a crawler fetches. The live printed URL is the one that matters, including the ugly HTTP version if that is what a directory still stores.

## Schema and entity signals only count on the surviving URL

Structured data and entity clues help after the crawler is on the right page. They do not repair a chain that ends on the wrong page. If the hop stack lands on the homepage, the Organization block on the drain page never gets read for that fetch. If the survivor is a different service, the markup describes that other service, and the citation follows it.

[Google's December 2, 2026 AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says structured data is not required for generative AI search, and there is no special schema.org markup you need to add. It still recommends structured data as part of overall SEO, because it helps with eligibility for rich results. I answered the odds question in [whether schema markup raises AI Overview chances](/blog/does-having-schema-markup-increase-your-chances-of-appearing-in-ai-overv). Here the point is narrower: markup on a page the chain never reaches cannot fix the citation.

I still want the markup on the survivor to match the visible page. If the H1 says drain cleaning and the markup names a different service, the hop fix only got the crawler to a page that disagrees with itself. First the chain, then the match.

### Special schema is not the missing piece

Owners sometimes add another script tag after they see a wrong citation. Google does not publish a special AI Overview type, and a new type will not flatten a hop. The missing piece is the surviving URL. Once that URL is the live service page, keep the markup you already use for the business and the page. Do not invent a second schema project to paper over a 3-hop leftover.

Does Google require special schema for AI Overviews? No. The December 2, 2026 guide says there is no special schema.org markup you need to add. I still keep ordinary page and organization markup, because it helps Search understand the survivor. I do not add a new type to compensate for a chain.

### Orphan pages and hops that hide the destination

An orphan page is a URL no other page on the site links to. [Google's link best practices, last updated December 10, 2025](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), say every page you care about should have a link from at least one other page on your site. A live service page can become a practical orphan when every internal link still points at the old hop URL and nothing on the site points at the survivor.

That is an entity problem as well as a crawl problem. I wrote about hop agreement in [how internal linking affects entity relationships for AI](/blog/how-does-internal-linking-affect-entity-relationships-for-ai). If the visible anchor says "drain cleaning" and the href still walks a chain to the homepage, the relationship you meant to teach never lands on the drain page.

Does an orphan page fail an entity relationship? It fails the practical test when nothing on the site names that page and opens it. A sitemap entry alone does not replace an internal link. After I flatten a chain, I add at least one in-context link to the survivor so the live service page is not sitting off the map.

### Organization markup on a page the crawler never kept

Google's Organization documentation recommends putting organization details on the home page so Search can disambiguate the business. That markup still has to be on a URL the crawler actually keeps. If JavaScript injects the Organization block after load, Google's structured data introduction says it can read JSON-LD injected that way. An entity audit still fails in practice when the chain never delivers that page, or when the surviving URL is a different page whose visible name and markup describe another offer.

I do not treat "the script exists in the repo" as a pass. I treat the HTML on the final 200 as the pass. If the hop ends on the wrong page, I fix the hop first, then I re-read the markup on the survivor.

Does JavaScript-added Organization markup fail an entity SEO audit? Not automatically, because Google documents that it can read JSON-LD injected by JavaScript. It fails when the audit never sees that markup on the URL the crawler kept, or when the kept URL is the wrong page. I audit the survivor, not the intended URL sitting behind a chain.

### Internal links that still point at the first hop

Google does not publish a maximum number of internal links per page. The same December 10, 2025 link page says there is no magical ideal number, and that if you think it is too much, it probably is. Count is the wrong fight. Destination is the fight. A nav, a footer, and a service card should point at the URL that returns 200, not at a hop that used to be the service page.

When I flatten a chain, I update the internal links in the same pass. Leaving the menu on the old slug forces every visitor and every crawler back through the leftover hop you just decided to retire.

Does Google publish a maximum number of internal links per page? No. I still keep the links on a service page readable. A card that says "drain cleaning" should open `/drain-cleaning` as a 200, not as the first hop in a leftover stack.

## Flatten the chain on the live site

Flattening means the old URL points straight at the final 200. You do not need a redesign to do that. You need a mapping of every leftover service URL to the live page that still sells that job, then one permanent server-side hop for each row. Heading changes and URL changes during a rebuild are a different project. This work is the live site as it stands today.

[Google's site-move guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) recommends server-side permanent redirects from old URLs to the mapped new URLs, and it recommends testing with URL Inspection for single URLs or with command-line tools for large lists. After the redirects are on, Google says to check that canonical annotations use the new URLs. I follow that order on a live shop site even when the "move" is only a leftover chain.

I do the map before I touch a rule. If I start deleting hops without a map, I can collapse a chain onto the wrong survivor and make the citation worse. The map is old URL, final URL, and job name. Every later check uses those three fields.

### One hop to the final service URL

Write the map in plain rows. Old URL. Final URL. Job name. Then change the server or host rule so the old URL returns one 301 or 308 to that final URL. Delete the middle rule that used to catch the old slug and send it somewhere temporary. If HTTPS and www still need a hop, combine them so the printed URL does not walk both as separate steps when you can avoid it.

Keep retired offers honest. If you no longer sell a job and nothing replaced it, a 404 or 410 is cleaner than a hop to the homepage. If you merged two old service pages into one live page, hop both old URLs to that one survivor. The survivor has to be the page that actually covers the merged work.

| Old URL still in the wild | Final URL that should return 200 | Job the survivor must sell |
| --- | --- | --- |
| `http://example.com/services/drains` | `https://www.example.com/drain-cleaning` | Drain cleaning |
| `https://example.com/drain-cleaning` | `https://www.example.com/drain-cleaning` | Drain cleaning |
| `https://www.example.com/emergency-plumber` | `https://www.example.com/emergency-drain-cleaning` | Emergency drain cleaning |
| `https://www.example.com/heater-special-2023` | `https://www.example.com/water-heater-replacement` | Water heater replacement |
| `https://www.example.com/old-septic-page` | 410, if the offer is gone and nothing replaced it | No live replacement |

Those example.com rows are a pattern, not a client site. The point is the map. Each leftover address gets one destination, and that destination is the page that still sells the named job.

### Keep access rules on every host in the chain

A chain can start on a host that allows `OAI-SearchBot` and end on a host that blocks it. OpenAI's ad-landing guidance says to check each host involved in a redirect, and that a firewall, CDN, or bot-protection service can deny a crawler even when robots.txt allows it. The parent crawler piece covers who should be allowed to read the site. On this pass I only confirm that the hop does not walk onto a host that undoes that permission.

I also recheck after the host or CDN changes, because a new bot rule can break the last hop without touching the redirect map. The starting URL can still 301 correctly and still fail if the destination host returns 403 to the search crawler.

A booking subdomain is a common last hop. The service URL looks fine until the chain sends the crawler to `book.example.com`, and that host challenges every bot. The citation then fails even though the marketing site is open. I either keep the offer on the main host or I open the destination host to the same search crawlers.

### What I change in the same pass as the hop

The hop is not finished when the server rule changes. I update the canonical tag on the survivor, the sitemap row, the nav href, the service cards, and any on-site button that still points at the old slug. If those stay on the hop URL, the live site keeps teaching the leftover path.

I also update the Google Business Profile website field and the top directory listings when I can. Those off-site URLs are often the ones AI answers still cite. A clean server hop helps, and a profile that still stores the 2022 slug keeps sending crawlers into the old chain.

If I cannot edit a directory the same day, the server hop still has to be one step. The listing can keep the old slug for a while. The live site should not make that old slug walk three leftovers while I wait on the directory login.

I keep the map after the pass. The next plugin update, host move, or profile edit gets checked against the same rows. A chain that comes back is cheaper to catch on the printed URLs than in a wrong citation a buyer already tapped.

## After the hops collapse, check the citation again

Flattening the chain is the fix. The proof is the next fetch. I request the old URLs again, confirm one hop or zero hops, and read the surviving H1. Then I look at Search Console. The generative AI performance report groups pages by the final URL linked after any redirects, and it assigns most of that data to the canonical URL. If the old drain URL still shows up as its own cited page, Search has not finished swapping to the survivor.

[Search Console's generative AI performance report help](https://support.google.com/webmasters/answer/16984139?hl=en) says the report covers AI Overviews and AI Mode, and that the pages dimension groups by the final URL linked after any redirects. As of August 31, 2026, Google says those insights rolled out to all properties worldwide. A missing report usually means too few impressions, or that the property is excluded from Search generative AI features.

I also re-ask the same buyer questions in ChatGPT and Google. I am not scoring a ranking. I am checking which URL the answer cites. If the cited URL is now the live service page, the chain fix is doing its job. If the cited URL is still a hop or the homepage, I go back to the log.

### What I watch for two crawl cycles

I do not expect every old citation to flip the afternoon I change a rule. Google's site-move guide says a medium-sized site can take a few weeks or more to show new URLs instead of old ones. I watch the hop log, the generative AI pages table, and a handful of buyer questions in ChatGPT and Google. The question I care about is whether the cited URL is the live service page.

If an answer still cites the old hop, I check whether that old URL now lands on the survivor in one step. If it does, I wait for recrawl and I request indexing on the final URL. If it does not, the chain is still live and the citation is telling the truth about your server.

Two crawl cycles is a practical window, not a promise. Some URLs move faster. Some linger because old citations and directories keep feeding the old address. I keep the hop log until the cited URL and the live 200 are the same page.

### A short live-site checklist

Use this after the rules change, and again after any host move.

- Every printed service URL reaches the matching live page in 0 or 1 hop.
- The live page returns 200 and names the job in the H1.
- Canonical, sitemap, and internal links all use that same live URL.
- No service URL dumps to the homepage while a real replacement page exists.
- Temporary hops are only on offers that are actually temporary.
- Every host in the path still allows the search crawlers you want cited.
- Search Console's generative AI pages view is grouping on the survivor, not the leftover.
- The Business Profile and top directories store the live 200 URL, not the old slug.
- A fresh ChatGPT or AI Overview answer cites the survivor when it cites your site.

### What I do not fold into this pass

I do not rewrite headings, rebuild templates, or change the service copy unless the surviving page is actually the wrong offer. Those jobs belong to a redesign. This pass is the live hop map. If the right page is already live and the chain is the only miss, flattening the hops is the whole job.

I also do not treat a new llms.txt file as a redirect fix. Access and destination are different checks. The parent crawler piece covers who should read the site. This piece covers where the hop lands after they are allowed in.

A crawler that is allowed in can still be sent to the wrong surviving page. Permission without a clean hop is how a site stays readable and still gets cited for the wrong offer. I finish the access check, then I finish the hop log, and I do not treat either one as a substitute for the other.

## Frequently Asked Questions

### How does structured data differ from unstructured content for AI indexing?

**Structured data labels facts in a machine-readable block, while unstructured content is the visible copy a crawler reads on the surviving page.** [Google's structured data introduction, last updated December 10, 2025](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), says structured data is a standardized format for classifying page content, and Google uses it to understand the page and to enable rich results. AI Overviews still start from indexed pages and snippets. If a redirect chain lands on the wrong URL, both the visible copy and the markup on the intended service page stay unread for that fetch. I want both layers on the survivor, and I want the crawler to actually keep that survivor.

### Where do AI Overview impressions show in Search Console?

**AI Overview impressions show in the Generative AI performance report for Search, which covers AI Overviews and AI Mode.** [Search Console help for that report](https://support.google.com/webmasters/answer/16984139?hl=en) says impressions count how many times links to your site were shown in those features, and the pages dimension groups by the final URL linked after any redirects. The same data also sits inside the Web search type of the overall Performance report. If the report is missing, the property usually has too few impressions or is excluded from Search generative AI features. After a chain fix, I watch that pages table to see whether the survivor is the URL getting the impressions.

### Does FAQ schema still matter for AI visibility in 2026?

**FAQ rich results no longer appear in Google Search, so FAQ schema is not a citation switch, and a visible FAQ on the surviving page still helps a reader and a crawler.** [Google's Search Central changelog](https://developers.google.com/search/updates) recorded on May 8, 2026 that FAQ rich results would no longer appear starting May 7, 2026, and a June 15, 2026 entry removed the FAQ rich result documentation because the feature is no longer shown. Keep the questions and answers in visible HTML on the live service URL. A chain that ends on the wrong page hides that FAQ the same way it hides the offer. I still write the FAQ for people, and I still put it on the page the hop is supposed to reach.

### What is entity SEO and how does it relate to AI visibility?

**Entity SEO is the work of making the business, the people, and the services identifiable as the same real-world things across the pages and profiles AI systems read.** For AI visibility, that identity has to sit on URLs that survive. A clean Organization name on the homepage does not help a drain-cleaning question if the old drain URL hops to a different service. I treat entity work as naming the right thing on the page the crawler actually keeps. If the cited URL and the named service disagree, the entity story breaks even when the brand name is spelled correctly.

### Does a footer link to the homepage count as an entity relationship?

**A footer link labeled Home points at the homepage, and it does not by itself prove that a service page belongs to that business entity.** Google's link documentation says descriptive anchor text helps people and Google understand the linked page. A sitewide Home link is navigation. The service relationship is the in-context link that names the job and opens the live service URL that returns 200. If that footer or nav href still walks a redirect chain, fix the destination before you count the relationship. I count the hop that actually opens the service page, not the sitewide link that only proves the homepage exists.

### Does Organization markup get a brand into Google AI Overviews?

**No. Organization markup helps Google understand and disambiguate the business, and Google says there is no special schema required for AI Overviews.** [Google's Organization documentation, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/organization), recommends organization details on the home page for disambiguation, logo, and contact facts. [The December 2, 2026 AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says structured data is not required for generative AI search. A brand still needs an indexed, snippet-eligible page, and a redirect chain can keep that page from being the URL Search cites. I keep Organization markup on the home page, and I still flatten the service hops so the cited URL can be the job page.

### Does a homepage link make a page rank higher?

**No. Google does not publish a rule that a homepage link raises a page's rank, and a homepage link is mainly a crawl path plus a relevance clue.** [Google's December 10, 2025 link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) say Google uses links to find pages and as a relevancy signal, and every page you care about should have a link from at least one other page. A homepage link to a service URL that still redirects is a weaker path than a homepage link straight to the live 200. Rank is not a promise I attach to that link. I still point the homepage card at the survivor, because that is the URL I want crawled and cited.

### What is Speakable schema and does it affect AI or voice search?

**Speakable schema marks sections of an Article or WebPage for text-to-speech on Google Assistant news answers, and it is not an AI Overview or ChatGPT citation control.** [Google's Speakable documentation, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/speakable), says the feature is beta, works for U.S. users with Google Home devices set to English, and is aimed at English news publishers. A local service site should not expect Speakable to fix a wrong-page citation. The hop still has to land on the page that sells the job. I leave Speakable off a plumbing or HVAC service page unless that page is actually news content in the documented scope.

### Do nosnippet and noindex limit AI Overviews?

**Yes. nosnippet blocks a text snippet and prevents the content from being used as a direct input for AI Overviews and AI Mode, and noindex keeps the page out of Google Search, including those AI features.** [Google's robots meta tag documentation, last updated March 24, 2026](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), applies nosnippet to web search, AI Overviews, and AI Mode. Those rules only work if the crawler can fetch the page. A redirect chain that ends on a different URL means the nosnippet or noindex on the intended service page may never be the rule Search reads. I check those tags on the survivor, because that is the response Search actually keeps.

## Get the weekly AI visibility notes

I send one email a week with one practical AI visibility fix from the work I run at Spurlock Studios LLC. If leftover hops are sending crawlers to the wrong service page, the next note will stay on the live-site checks you can run without a rebuild.

Join the list on the [contact page](/contact). New posts also go out on the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next breakdown in your inbox, sign up on that page.
