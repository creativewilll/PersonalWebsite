---
title: "Why Soft 404 Pages Keep Dead Offers Alive in AI Answers"
slug: "soft-404-pages-keep-dead-offers-in-ai-answers"
date: "2026-11-12"
lastModified: "2026-11-12"
author: "William Spurlock"
readingTime: 34
categories:
  - "AI Visibility"
tags:
  - "soft 404"
  - "dead offers"
  - "AI answers"
  - "ChatGPT"
  - "Google AI Overviews"
  - "HTTP status codes"
  - "discontinued products"
  - "AI visibility"
featured: false
draft: false
excerpt: "Soft 404 pages keep dead offers alive in ChatGPT and AI Overviews because leftover 200 URLs still show old prices. Return a real 404 or a matching redirect."
coverImage: "/images/blog/soft-404-pages-keep-dead-offers-in-ai-answers.png"
coverImageAlt: "A dark wooden counter holding an empty glass display case, lit by a single warm beam, with a blank paper card standing inside."
seoTitle: "Soft 404 Pages Keep Dead Offers Alive | William Spurlock"
seoDescription: "Soft 404 pages keep discontinued prices alive in ChatGPT and AI Overviews. Return a real 404, 410, or a matching redirect so dead offers stop getting cited."
seoKeywords:
  - "soft 404 pages"
  - "dead offers in AI answers"
  - "discontinued prices ChatGPT"
  - "Google AI Overviews old prices"
  - "200 OK empty offer URL"
  - "404 vs 410 discontinued product"
  - "soft 404 Search Console"
  - "dead offer URL AI visibility"
aioTargetQueries:
  - "How do soft 404 pages keep discontinued prices and offers alive in ChatGPT and Google AI Overviews?"
  - "What is a soft 404 on an offer or pricing URL?"
  - "Should I redirect a dead offer URL or let it 404?"
  - "Does a 200 OK empty product page still get cited by AI?"
  - "How do I find leftover offer URLs that still return 200?"
  - "Should a temporarily sold-out product return 404?"
  - "Does redirecting a dead offer to the homepage stop AI from citing the old price?"
  - "How do I find the right questions to build content around for AI visibility?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "refreshing-old-content-for-the-ai-era-a-practical-framework"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Google Search Console"
  - "Google AI Overviews"
  - "Google AI Mode"
  - "ChatGPT"
  - "OpenAI"
  - "OAI-SearchBot"
  - "ChatGPT-User"
  - "Google Merchant Center"
  - "schema.org"
serviceTrack: "ai-visibility"
---
# Why Soft 404 Pages Keep Dead Offers Alive in AI Answers

Soft 404 pages keep dead offers alive in AI answers because the URL still returns 200 with leftover price and offer copy that ChatGPT and Google AI Overviews can still read. The offer is gone from the shop. The page still looks live to a crawler, so the old number stays quotable.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I've built 600+ automations, with 500+ live, spent 20,000+ hours architecting agentic systems, and saved clients 35,000+ hours. I've been SEO-certified since 2021, and I now run that same work as AEO, AIO, and GEO. The pattern I keep seeing on operator sites is simple: someone retires a package, the CMS leaves a polite empty page, and the old price keeps showing up when a buyer asks an assistant what you charge.

This is a spoke off [refreshing old content for the AI era](/blog/refreshing-old-content-for-the-ai-era-a-practical-framework). That parent piece is the refresh audit for pages you still want cited. This one is the leftover URL after you already decided the offer is dead. I'm not walking the refresh checklist again, and I'm not covering how to chase a model after it already quoted a stale number.

A dead offer is any price, package, SKU, or seasonal special you will not honor anymore. The leftover URL is the public address that still answers as if that offer were live. Buyers still type the old name. Assistants still fetch the old path. If that path still returns 200, the old number is still in play.

I keep this job separate from rewriting a page you still want quoted. If the current furnace tune-up page is stale, refresh that page. If `/spring-tune-up-89` is a deal you killed in April, finish that URL. Mixing those two jobs is how shops keep polishing a page they should have retired.

## What a soft 404 actually is on a live-looking URL

A soft 404 is a URL that tells a person the thing is gone, or shows almost no main content, while the server still answers with 200 success. Google's [crawling-error guide, last updated December 7, 2026](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors), defines it that way and also covers empty pages. Search Console can flag those URLs in the Page indexing report. The shop owner often never sees the flag, because the page still opens in a browser.

The status code is the part crawlers trust first. [Google's HTTP status-code guide, last updated February 4, 2026](https://developers.google.com/search/docs/crawling-indexing/http-network-errors), says a 2xx response means Google may consider the content for indexing. A 200 does not guarantee indexing. It does mean the body is still eligible to be read. If that body still names a price, a package, or a buy button, a retrieval system has something to quote.

A real 404 or 410 is the opposite signal. The same HTTP guide says Google does not use content from URLs that return 4xx, and already-indexed URLs that start returning 4xx get removed from the index over time. That's the clean way to tell a crawler the offer URL is finished. A pretty "sorry, this deal ended" page can still help a human. It has to ride on a real 404 or 410, or the server is still calling the URL a success.

### The status code Google actually reads

People mix up three different "gone" signals, and only one of them is the HTTP status. The words on the page can say the product is unavailable. The title tag can still say the old package name and the old price. The server can still return 200. Crawlers and assistants that fetch the URL get all three, and the 200 is what keeps the URL in the live set.

Google's Search Console help for the [Page indexing report](https://support.google.com/webmasters/answer/7440203) describes a soft 404 as a user-friendly not-found message without a 404 HTTP response code. The recommended fix for a truly missing page is to return 404. You can still put useful links on that error page. The status code is what tells Search the page should not stay indexed.

| What a person sees | What the server returns | What a crawler can still treat as live |
| --- | --- | --- |
| "This offer is no longer available" plus the old price in the title | 200 | The old offer copy, the old price, leftover schema |
| A blank product template with the header and footer still loading | 200 | An empty success page that may get flagged as a soft 404 |
| A clear not-found page with links back to current services | 404 or 410 | Nothing from that URL, once Google recrawls it |
| The successor package or the current pricing page | 301 to a matching URL | The new page, if the redirect lands on a real replacement |

### Empty offer pages that still look finished

A lot of shop themes never fully delete a product. The catalog row is gone, the template still loads, and the page still has a header, a footer, and a leftover heading. To a person who skims, it looks like a thin product page. To Google, it can look like a soft 404 if the main content is missing. Either way, leftover title text, meta description, or JSON-LD can still carry the old price.

That's the trap on offer URLs. A missing JavaScript file or a broken database connection can also produce a soft 404, and Google lists those causes in the same crawling-error guide. On a retired offer, the more common shop version is quieter. The CMS "unpublished" the product, the URL still resolves, and the leftover copy is still sitting in the HTML a crawler receives.

### Unpublished is not the same as gone

Shop admins use a handful of states that feel finished on the inside and stay live on the outside. Draft means the page should not be public. Unpublished often means the catalog hid the product from the grid while the old URL still answers. Deleted should mean the URL is gone. A lot of themes skip that last step and keep serving the template.

I paste the old offer URL into a fresh browser before I trust the admin screen. If it still returns 200 and the old price still appears in the HTML, the offer is still public, no matter what the CMS badge says.

| CMS state the owner sees | What the public URL often still does | What I treat it as |
| --- | --- | --- |
| Draft, never published | 404, or no public URL at all | Fine, if nothing ever linked it |
| Unpublished or hidden from the catalog | 200 with leftover title, price, or empty template | Still a live offer URL until the status changes |
| Deleted in admin, theme still resolves the path | 200 "product not found" page | Soft 404 until the server returns 404 or 410 |
| Deleted, server returns 404 | Real not-found | Finished, once the sitemap and internal links drop it |
| Redirect plugin sends every miss to the homepage | 301 or 302 to `/` | Soft-404 risk, and a bad landing for the person who clicked |

The hide-from-catalog move is the one that fools people. The product disappears from the shop grid, so the owner thinks the offer is gone. Old emails, old ads, and assistants do not browse the grid. They open the URL.

## How do soft 404 pages keep discontinued prices and offers alive in ChatGPT and Google AI Overviews?

**They keep the dead offer fetchable. A 200 URL with leftover price copy is still a live page, so ChatGPT search and Google's generative features can still retrieve the old number.** Google's [generative AI optimization guide, last updated December 2, 2026](https://developers.google.com/search/docs/appearance/ai-features), says AI Overviews and AI Mode use retrieval-augmented generation: they pull relevant pages from the Search index, then review the information on those pages to write the answer. If the indexed page still states the old price, that sentence is still available to quote.

ChatGPT has its own fetch path. [OpenAI's crawler overview](https://developers.openai.com/api/docs/bots), which I read on November 12, 2026, says OAI-SearchBot is used to surface websites in ChatGPT's search features. The same page says ChatGPT-User may visit a web page when a person asks ChatGPT a question. OpenAI does not publish a soft-404 policy that matches Google's Search Console flag. The practical fact is enough: if the URL still returns the old offer, a fetch can still see it.

### Retrieval still reads a 200

Google is explicit that generative AI features on Search are rooted in core Search ranking and quality systems. A page has to be indexed and eligible to show with a snippet before it can appear in those features. A leftover offer URL that still returns 200 can stay in that eligible set, especially if internal links, old ads, or a sitemap still point at it.

That's why a dead offer can outlive the sale. The buyer asks what a drain cleaning costs, or what last year's starter package included. The assistant retrieves a page that still answers with last year's number. The shop already moved on. The URL did not.

I see the same shape on service sites and product sites. A home-service company retires an $89 special and leaves the landing page up with "this offer has ended" under the old headline. A catalog shop deletes the SKU in the admin and leaves the product URL resolving. In both cases the public page still looks like an answer.

### Sitemaps and old links keep the fetch alive

A leftover URL is easier to retrieve when the site still points at it. Google's ecommerce structure guide says crawlers find pages by following links, and that a sitemap can surface URLs a crawler would not otherwise find. If the retired special is still in `sitemap.xml`, still in a "current offers" module, or still linked from a blog post, you are still advertising that address.

Old ads and printed pieces do the same thing from outside the site. A flyer, a directory listing, or a year-old email can keep sending people and fetchers to the dead path. You cannot edit every third-party copy this week. You can make the URL tell the truth when they arrive.

That's also why I check the final URL after redirects. A 200 on the first hop is enough. A chain that eventually lands on the homepage is a different mess, and I cover that in the redirect section. The first job is to know whether the old path still answers as a live page.

### Leftover price copy is still an answer

Answer engines lift short, self-contained facts. A price, a package name, and a "starting at" line are exactly that kind of fact. If those lines are still on a 200 page, they can still be extracted even when the buy button is gone.

Product markup makes the leftover louder. [Google's Product structured data intro, last updated December 10, 2025](https://developers.google.com/search/docs/appearance/structured-data/product), says product pages can show price and availability in richer Search results, and that Merchant Center feeds and on-page markup can both feed those experiences. I covered how a catalog becomes machine-readable in [product schema for AI](/blog/product-schema-for-ai-making-your-catalog-machine-readable). The failure mode here is narrower: the visible page and the leftover Offer block still describe a deal you no longer sell.

| Surface that still names the old offer | Why an assistant can still use it | What to change on the URL |
| --- | --- | --- |
| Visible headline, price, or "starting at" line | Retrieval can quote the sentence | Remove the offer, or take the URL off 200 |
| Title tag and meta description | Snippets and previews still print the old deal | Rewrite or retire with the page |
| Product or Offer JSON-LD | Machines read price and availability without the paragraph | Drop the markup with the offer, or mark a living SKU honestly |
| Merchant Center row still in the feed | Google can combine feed data with the landing page | Remove discontinued items from the feed |
| Internal links, old emails, and sitemap entries | Crawlers keep finding the URL | Unlink it, and drop it from the sitemap |

## The 200-OK empty offer page that still looks live

The dangerous page is the one that looks finished enough to quote and empty enough to confuse. A true blank page may get flagged. A half-dead offer page often does not, because it still has a product name, a price, and a paragraph of old sales copy. Search Console may never call it a soft 404. Assistants can still treat it as a source.

That's the gap between a Search Console error and an AI citation problem. Google's soft-404 flag is about pages that look missing or empty. A retired offer page that still has the old sales copy is a different mess. It looks like a real page. It returns 200. It still answers a price question with a number you no longer honor.

### Leftover Product markup on a retired SKU

When a theme leaves JSON-LD on the page after the product is gone, the machine-readable copy can outlast the visible "unavailable" note. A crawler that reads structured data still sees a name, a price, and maybe InStock if the template never flipped. Google's Merchant Center [availability help](https://support.google.com/merchants/answer/6324448), which I read on November 12, 2026, says landing-page availability, structured data, checkout, and the feed have to match. A discontinued item should come out of the product data entirely. Leaving `out_of_stock` on a product you no longer sell is the wrong Merchant Center move, and leaving InStock on a dead URL is worse.

I keep this distinct from a living catalog. If the SKU still exists and will come back, the URL stays, and availability tells the truth. The sold-out strain problem is that living-menu case, and I wrote it up in [when ChatGPT still recommends yesterday's sold-out strain](/blog/when-chatgpt-still-recommends-yesterdays-sold-out-strain). A discontinued offer is the other branch. The thing is not coming back, so the public URL should stop answering as if it were.

### Title tags and old ads that still name the deal

Even a cleaned-up body can leave the old offer in the title tag, the meta description, or an old ad landing URL. Those strings are short, dated-looking, and easy to extract. An assistant that only needed a price can lift them without reading the rest of the page.

Old campaign URLs are a common leftover. The sale ended, the homepage banner came down, and `/spring-tune-up-89` still returns 200 with the old headline. Paid traffic stopped. Organic and AI retrieval did not get the memo, because nobody changed the URL.

### Service pages that still sell last year's package

Service businesses do this with packages more than SKUs. The starter retainer, the spring HVAC special, the "new customer drain clean" page. Sales stopped offering it. The page stayed up because nobody owned the URL after the campaign ended. The headline still names the package. The first paragraph still names the price. An assistant asked "what do you charge for a drain clean" can still lift that line.

I look at the first screen of HTML. If a buyer, or a fetcher, can still read the old package name and the old number without scrolling past a tiny "this offer ended" note, the page is still selling the dead offer. A footnote does not cancel a headline.

### Catalog pages that lost the product and kept the template

Catalog shops have the same leftover with different chrome. The product is gone from inventory. The URL still loads the product template. Sometimes the buy button is disabled. Sometimes the page says unavailable. The title tag, the image alt text, and the Offer block can still carry the old name and price.

Google's Product structured data intro says price and availability can appear in richer Search results, and that Merchant Center feeds and on-page markup can both feed those experiences. A retired SKU that still emits an Offer is still handing machines a product record. I want that record gone with the offer, or honestly marked if the SKU is only paused.

- The H1 still names the retired package.
- The first paragraph still states the old price.
- The title tag still includes the old price or the old offer name.
- JSON-LD still lists an Offer with a price.
- The sitemap still lists the URL as a current page.
- An old email, PDF, or directory listing still points at it.

## Why a real 404 or 410 beats a polite leftover page

A real 404 or 410 is the honest end of a URL that has no replacement. Google's crawling-error guide says those status codes tell search engines the page does not exist and should not be indexed. You can still serve a helpful not-found page for the person who clicked an old link. The server just has to return the error code with that page.

A polite leftover page tries to be kind and ends up lying. It keeps the URL alive, keeps the old copy fetchable, and often keeps the old price in a place a machine can lift. The visitor who wanted the deal gets a shrug. The assistant that fetched the URL still has a number.

### What 404 and 410 tell a crawler

Google treats 404 and 410 the same for indexing. The December 7, 2026 crawling-error guide notes that 410 generally leads to less frequent crawling. Either code is fine for a page that is gone with no replacement. What matters is that the crawler can actually see the code.

That last point is easy to miss. The same guide says not to block those URLs in robots.txt, because Google needs to crawl the removed URL to see the 404 or 410 and drop the page from the index. If you hide the dead offer behind robots.txt, you also hide the status code that would have retired it.

Known 404s are normal. Google says returning 404 or 410 for pages that no longer exist will not trigger a manual action or harm the rest of the site's indexing. Already-crawled 404 URLs also do not meaningfully consume crawl budget. You do not need to keep a dead offer page alive to "protect SEO."

### Don't hide the dead URL from the crawler

The instinct after a 404 shows up in Search Console is to block the path. Google's crawling-error guide says the opposite for removed pages. Google needs to crawl the URL to see the 404 or 410 and drop it from the index. A robots.txt block hides the status code, so the old URL can linger.

I also pull the URL out of the sitemap in the same pass. Leaving a retired offer in the sitemap is another way of asking Google to keep checking a page you already killed. The crawler can still find a 404 later. The sitemap should list pages you want treated as current.

### 404s on the rest of the site are a different pile

Search Console will also show 404s for mistyped URLs that never existed. Google says those unknown URLs are normal and can usually be ignored. I do not spend a morning "fixing" every 404 on the property. I spend it on the known offer URLs you used to sell, the ones still named in emails, ads, and old posts.

That split keeps the work small. A random `/wp-admin` probe is noise. `/spring-tune-up-89` after you killed the spring special is the URL that can still feed an old price into an answer.

### Helpful not-found pages still need the error code

A custom 404 can still help the person who followed an old email or a printed flyer. Google's guide suggests saying clearly that the page cannot be found, matching the rest of the site's look, and linking to current categories, popular pages, or the homepage. Those links help the visitor. They do not turn the missing offer back into a live page.

The rule is the status code. Google says custom 404 pages are for users, and the server should still return 404 so those pages are not indexed. A branded "offer ended" page that returns 200 is the soft-404 pattern with better graphic design.

Checklist for a retired offer with no replacement:

- Return 404 or 410 on the old URL.
- Tell the visitor the page is gone, in plain language.
- Link to the current services or catalog, not to a fake copy of the old deal.
- Remove the URL from the sitemap.
- Remove internal links that still point at it.
- Leave the URL crawlable so Google can see the 404 or 410.
- Pull the discontinued item out of any merchant feed.

## Should I redirect a dead offer URL or let it 404?

**Redirect only when a real replacement page answers the same need. If the offer is gone and nothing on the site replaces it, return 404 or 410.** Google's crawling-error guide says a 301 is the right move when the page moved or has a clear replacement. It also says redirecting missing URLs to the homepage, or serving placeholder content instead of 404 or 410, can confuse users and search engines, and Google treats those cases as soft 404 errors.

That's the decision in one pass. A renamed package with a current page gets a 301 to that page. A seasonal special that will never return, with no successor, gets a real error code. A homepage dump is the move that looks tidy in a plugin and keeps the mess alive.

### When a 301 is the honest replacement

A 301 is honest when the visitor who wanted the old URL would be well served by the new one. The furnace tune-up moved from `/specials/fall-89` to `/services/furnace-tune-up`. The old product was replaced by a successor SKU with its own page. Google's HTTP guide treats 301 as a strong signal that the target should be processed. The visitor lands on the current offer, and crawlers are pointed at the current page.

The replacement has to be close. Sending every retired special to a generic services index is weaker than sending it to the current version of that same job. If you cannot name the replacement in one sentence, you probably do not have one.

### Homepage dumps and placeholder pages

A homepage redirect feels safe because the visitor still sees the brand. Google's crawling-error guide calls out the opposite: redirecting nonexistent URLs to an unrelated page such as the homepage can be treated as a soft 404. The old price may disappear from that hop, and the site still taught crawlers that missing URLs resolve to a live page.

Placeholder content is the same idea with extra words. A page that says "check back later" for an offer you already killed, still returning 200, is still a live URL. If the offer is finished, finish the URL.

### Redirect plugins that treat every miss the same

A lot of shops install a redirect plugin and send every missing URL to the homepage or to `/shop`. That feels tidy because the visitor never sees an error. Google's crawling-error guide says redirecting nonexistent URLs to an unrelated page can be treated as a soft 404. The old offer URL still resolves. The visitor who wanted last year's package lands on a page that does not mention it.

I only keep a catch-all redirect when a commonly mistyped URL clearly belongs to an existing page. A retired offer is not a typo. It is a finished address. Give it a real replacement or a real 404.

### How I decide in one sitting

I put the old URL, the offer name, and the current catalog on one sheet. If I can point at a current page that answers the same need, I 301. If I cannot, I 404 or 410. If the SKU is coming back, I leave the URL up and tell the truth about availability. That is the whole decision. The rest is cleanup: sitemap, internal links, feed row, and title tag.

| Situation | Best URL response | Why |
| --- | --- | --- |
| Offer moved to a current page that answers the same need | 301 to that page | The visitor and the crawler both land on the replacement |
| Product replaced by a successor SKU | 301 to the successor | The catalog still has a real next page |
| Offer is gone, nothing replaces it | 404 or 410 | The URL stops being a live answer |
| Temporary sellout, SKU will return | Keep 200, mark unavailable | Google's pause-business guide says keep the page and mark it out of stock |
| Missing URL dumped on the homepage | Avoid | Google can treat unrelated redirects as soft 404s |
| Pretty "not found" page returning 200 | Change to 404 or 410 | The words are not the status code |

## How I hunt leftover offer URLs without rebuilding the site

I start with the offers you already know are dead, then I ask the site where those URLs still live. You do not need a full rebuild to find them. You need a list of retired packages, old sale URLs, and deleted SKUs, then a status check on each one.

Search Console is the first public report. The Page indexing report can show Soft 404 as a reason a URL is not indexed cleanly. URL Inspection shows how Google fetched a specific address. Those tools catch the empty-page version. They will not always catch a retired offer page that still has a full paragraph of old copy, so I still open the URL myself.

### Start with retired offers, then test the URL

Write down every offer you stopped selling in the last two years. Include seasonal specials, old pricing pages, retired retainers, and SKUs you pulled from the catalog. Then request each URL and write down the status code, the final URL after redirects, and whether the old price still appears in the HTML.

A browser tab is not enough if the site is a JavaScript app. View the response a crawler would get, or use URL Inspection's tested page. If the first HTML still contains the old price, a fetch can still see it even when the later render looks cleaner.

I write the result down in a plain table. Path, status, final URL, old price still present, still in the sitemap, still linked from the nav. That table is the work list. Anything with a 200 and an old price is unfinished.

| Old offer URL | Status | Final URL | Old price still in HTML | Still in sitemap |
| --- | --- | --- | --- | --- |
| `/spring-tune-up-89` | 200 | same path | Yes | Yes |
| `/packages/starter-2025` | 301 | `/services/starter` | No, replacement is current | Old path still listed |
| `/products/retired-sku` | 200 | same path | Title tag only | No |
| `/specials/labor-day` | 404 | not-found page | No | Yes, leftover sitemap row |

Those four rows are the usual mix. One live leftover. One honest redirect with a stale sitemap entry. One template that hid the body and kept the title. One real 404 that the sitemap still advertises. You can clear that mix in an afternoon on a small site.

I also check the sitemap, the main nav, and any "current specials" module. A dead offer that is still linked from the homepage is still being advertised to crawlers. Google's [ecommerce structure guide, last updated December 10, 2025](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure), says Google finds pages by following links, and that crawlers generally do not use the search box. If you still link the old URL, you are still asking for it to be found.

### Search Console, sitemaps, and the merchant feed

After the URL list, I clean the three places that keep resurrecting it. Search Console shows soft 404s and 404s. The sitemap should not list retired offer URLs. If you use Merchant Center, discontinued products come out of the feed. Google's availability help is direct on that last point: do not set discontinued products to out of stock, remove them from the product data.

Temporary pauses are a different clock. The same Merchant Center help says not to delete an item just to hide it for a short stretch, because adding the offer back after deletion takes a long time to show again. Use pause or out of stock for a living product. Delete the row when the product is actually discontinued.

Hunt list I actually run:

- Export or write down every retired offer URL.
- Record status code, redirect target, and whether the old price is still in the HTML.
- Open Search Console Page indexing and look for Soft 404 on those paths.
- Run URL Inspection on the worst offenders.
- Remove retired URLs from the sitemap.
- Remove internal links, banners, and "related offers" modules that still point at them.
- Remove discontinued items from Merchant Center if you use it.
- Recheck the same URLs after the next crawl, not the same afternoon.

## What belongs on the URL after the offer is gone

After the offer is gone, the URL should do one of three jobs. It should send people to a real replacement, it should return a real not-found, or it should stay live only if the product is temporarily unavailable and still part of the catalog. Anything else is a leftover.

Google's [pause-business guide, last updated December 10, 2025](https://developers.google.com/search/docs/crawling-indexing/pause-online-business), is the temporary case. If you expect to sell again in the coming weeks or months, keep the site up, limit checkout if you must, and update Product structured data so availability matches. The same guide says not to use the Removals Tool for out-of-stock products, because people still need first-hand information and third-party pages may be wrong. That advice is for a pause. It is not a reason to keep a discontinued offer on a 200 page forever.

### Temporary sellouts stay on the URL

If the furnace special is coming back next month, or the SKU is sold out until the next shipment, keep the URL. Mark it unavailable on the page. Flip the structured data. If you run a feed, set out of stock. The living page can still explain the product. It should stop claiming you can buy it today.

That's the branch people mix up with a soft 404. A sold-out page that tells the truth is a live catalog page. A deleted offer that still returns the old price is a leftover. The first one needs honest availability. The second one needs to stop being a live answer.

### Discontinued offers leave the catalog

If you will not sell it again, take it out of the catalog story. Return 404 or 410, or 301 to a real successor. Remove the feed row. Remove the internal links. Take the URL out of the sitemap. If old PDFs or directories still point at it, the 404 is still the right public answer, and a helpful not-found page can send the person to what you sell now.

I do not keep a museum of dead prices "for SEO." Old offer pages that still quote a number you will not honor create support tickets and bad citations. The current pricing page, the current service page, and the current catalog are the URLs that should stay quotable.

### What the current offer page still has to carry

Once the dead URL is finished, the current page has to be able to answer the buyer. Name the job. Name the current price or the current "starts at" if that is how you sell. Say what is included. Say how to book or buy. If that page is thin, assistants will keep preferring whatever leftover page still has a clean number, even if that number is old.

This is the handoff back to the parent refresh work. I am not running that audit here. I am saying the current offer page has to exist and tell the truth, or retiring the old URL just leaves a hole where the price used to be.

### Third-party copies you do not control this week

Directories, old PDFs, and marketplace leftovers can still print the dead offer after your URL is fixed. I still fix my own URL first, because that is the copy I can change today. Then I update the listings I own. A third-party page that still names the old price is a later cleanup. It is not a reason to keep your own dead offer on a 200 page.

| Offer state | Keep the URL live? | Page should say | Feed and markup |
| --- | --- | --- | --- |
| Still selling | Yes | Current price and how to buy | In stock, matching the page |
| Temporarily unavailable | Yes | Unavailable, with a restock or return note if you have one | Out of stock, matching the page |
| Replaced by a successor | Old URL redirects | The successor page carries the current offer | Successor row and markup only |
| Discontinued, no replacement | No, return 404 or 410 | A helpful not-found page | Remove the item |

## A weekly check so dead prices stop getting quoted

A weekly check is enough for most shops. Dead offers do not need a daily content sprint. They need someone to notice when a URL, a feed row, or a leftover title tag still names a deal you killed. I put that check next to the rest of the site work, and I keep it short enough that it actually happens.

Google's generative AI guide tells site owners to keep important information accurate and up to date, because that helps pages get represented accurately when they are linked in generative AI responses. A retired offer URL is part of that accuracy job. If the current pricing page is clean and the old special still returns 200, the public record is still split.

### The five-minute URL check

Pick the offers you retired since the last check. Open each URL. Write down the status code. Search the HTML for the old price. If the URL still returns 200 and still names the old deal, it is not finished. If it 301s to a matching replacement, open the replacement and make sure the current price is the one on the page. If it 404s, leave it alone unless a lot of people still hit it from print or old emails, in which case the not-found page should send them to the current offer list.

Then ask ChatGPT and Google AI Overviews one buyer question that used to surface the old deal. I treat that as a spot check. If the old price still appears, I go back to the URL, the feed, and any third-party page that still prints it. I do not start a model-correction project from this check. The job this week is to stop serving the dead offer as a live page.

### Who owns the check on a small team

On a solo shop, the owner can run this in fifteen minutes on Friday. On a team, one person owns retired offers, the same way one person owns the current price list. If nobody owns the dead URLs, campaigns end, pages stay up, and the old number keeps getting quoted.

I keep the list in the same place as the current offers. When a package is retired, the URL decision gets written down the same day: 301, 404, or keep-and-mark-unavailable. Waiting until an assistant quotes the old price is how a five-minute URL fix turns into a month of confused buyers.

### What "done" looks like on the URL

Done is boring. The old path returns 404 or 410, or it 301s to a real replacement. The old price is gone from HTML, title tags, and markup. The sitemap no longer lists the retired URL. Internal links no longer point at it. The merchant feed no longer carries a discontinued row. The current offer page shows the number you will actually honor.

If any of those is still open, the offer is not fully retired. The shop may have stopped selling it. The public web has not.

I also recheck the current pricing page the same day. If the live offer page still says "call for pricing" while a retired special still prints $89, the leftover URL is the clearer answer. Finish the dead URL, then make sure the current page can actually be quoted.

That is the whole weekly loop. Kill or redirect the leftover. Keep the current offer honest. Spot-check one buyer question. Then leave it until next Friday.

### What I leave for the current offer pages

Once the dead URLs are actually dead, the current pages have to carry the offer. Put the current price, the current package, and the current availability on the page a buyer would land on. Keep the title tag honest. Keep markup matching the page. If you refreshed those pages already, the parent refresh framework is the place for that work. This check only asks whether a killed offer is still answering as if it were for sale.

Weekly checklist:

- List offers retired since last week.
- Check status codes on those URLs.
- Confirm the old price is gone from HTML, title tags, and markup.
- Confirm 301s land on a real replacement, not the homepage.
- Confirm discontinued items are out of the merchant feed.
- Confirm the sitemap no longer lists the retired URLs.
- Spot-check one buyer question in ChatGPT and Google AI Overviews.
- Fix any live URL that still quotes a deal you will not honor.

## Frequently Asked Questions

### How do I find the right questions to build content around for AI visibility?

**Start with the questions buyers already ask before they hire you or place an order, then keep the pages that answer those questions accurate.** Google's generative AI guide, last updated December 2, 2026, says these features retrieve relevant pages and review the information on them, so a page that still answers with a dead price is still answering. I write down the questions from calls, inbox threads, and Search Console queries, then I check whether the URL that answers each one is still a live, honest page. Soft 404 leftovers matter here because a retired offer URL can keep answering a price question you thought you had retired.

### Can a home service business build AI visibility without a big content budget?

**Yes. A home service shop can get cited from a small set of honest service pages, current prices, and clean URLs.** Google's generative AI guide says foundational Search practices still apply, including crawlable pages and accurate information, and it does not require a special AI file. I would rather see five current service pages with real prices than fifty leftover special URLs that still return 200. The budget goes into keeping those live pages true, including retiring the offers you no longer sell.

### How do I structure a blog post for AI visibility?

**Lead with the answer, name the entity, and keep the facts on the page matching the facts you will actually honor.** Google's generative AI guide, last updated December 2, 2026, says to organize content with paragraphs, sections, and headings that help readers, and to keep important information accurate. A post that quotes last year's package price needs the same URL hygiene as a product page. If the offer in the post is dead, the post and the offer URL both have to stop presenting it as current.

### How do statistics and data in content affect AI citation rates?

**Dated, sourced numbers give an assistant a fact it can quote, and stale numbers give it a fact you no longer stand behind.** Google's generative AI guide tells owners to check pages for factual errors and update them when information changes, because linked pages can be represented in generative AI responses. I cite the source and the date in the sentence when I use a third-party number. An old price on a leftover 200 page is the same class of stale fact, even when nobody thinks of a product URL as "content."

### What topics should I write about to dominate AI visibility in my industry?

**Write about the jobs, prices, constraints, and proof a buyer needs in your actual market.** Google's generative AI guide says unique, helpful, people-first content matters more than chasing every query variation, and it warns against scaled pages made mainly to manipulate responses. I pick topics from real buyer questions in that industry, then I keep the supporting offer URLs honest. A shop that still serves dead specials will keep feeding assistants old prices no matter how many new posts it publishes.

### How do I create content that directly answers questions AI systems get asked?

**Put the answer in the first sentences, in plain language, on a URL that still returns the truth.** Google's generative AI guide says these features retrieve pages and then review the information on those pages. If the question is "what does this cost," the live page has to show the current cost, and the retired offer URL has to stop showing the old one. I write the answer a buyer could lift, then I make sure no leftover 200 page is still offering a different number.

### What is a "citeable" piece of content and how do I create one?

**A citeable page is a live URL that states one clear fact, names who is speaking, and still matches what you sell today.** Google's generative AI guide says pages need to be indexed and eligible to show with a snippet before they can appear in AI Overviews and AI Mode. I make a page citeable by answering the question up front, dating any third-party number, and retiring URLs that still quote a dead offer. A polite empty page with last year's price is easy to fetch and a bad thing to cite.

### What is the best content format for getting cited in AI Overviews — listicles, how-tos, or long-form?

**The best format is the one that answers the buyer's question cleanly on a live page, whether that page is a how-to, a comparison, or a long guide.** I broke the format question down in [the content format that gets pulled into Google AI Overviews](/blog/the-content-format-that-gets-pulled-into-google-ai-overviews). Google's generative AI guide, last updated December 2, 2026, says there is no ideal page length and no requirement to chunk content into tiny pieces. Format will not save a retired offer URL that still returns 200 with the old price.

### How do I repurpose existing content to be more AI-friendly?

**Keep the pages that still answer a current question, update the facts, and retire the URLs whose offers are gone.** The parent refresh framework covers how to make an old page quotable again when you still want it cited. Repurposing a dead offer is a different job: if the package is finished, do not rewrite the leftover URL into a thinner version of the same dead deal. Point people at the current offer, or return a real 404 or 410 so the old price stops being a live answer.

## Get the weekly note on pages AI can still quote

I send one email a week on AI visibility work I actually run: which URLs still get fetched, which leftover pages still name a dead offer, and what I changed so the current price is the one a buyer can trust. If you want that in your inbox, join the list on the [contact page](/contact). New posts also land on the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If a dead offer is still showing up in answers, start with the URL. Then sign up if you want the next breakdown.
