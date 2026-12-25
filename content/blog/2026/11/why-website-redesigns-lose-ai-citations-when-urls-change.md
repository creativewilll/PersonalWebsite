---
title: "Why Website Redesigns Lose AI Citations When URLs and Headings Change"
slug: "why-website-redesigns-lose-ai-citations-when-urls-change"
date: "2026-11-24"
lastModified: "2026-11-24"
author: "William Spurlock"
readingTime: 27
categories:
  - "AI Visibility"
tags:
  - "website redesign"
  - "URL changes"
  - "heading changes"
  - "AI citations"
  - "Google AI Overviews"
  - "ChatGPT"
  - "301 redirects"
  - "AI visibility"
featured: false
draft: false
excerpt: "Website redesigns lose AI Overview and ChatGPT citations when URLs and headings change at launch. Map every old address and keep the cited passage live."
coverImage: "/images/blog/why-website-redesigns-lose-ai-citations-when-urls-change.png"
coverImageAlt: "A dark stone workshop at night with an empty left doorway, a brass key on the threshold, and a new wooden door open to warm interior light."
seoTitle: "Why Redesigns Lose AI Citations | William Spurlock"
seoDescription: "Website redesigns lose AI citations when URLs and headings change at launch. Map 301s, keep the cited passage, and recrawl so Google and ChatGPT still find you."
seoKeywords:
  - "website redesign AI citations"
  - "URL change Google AI Overviews"
  - "heading change ChatGPT citations"
  - "301 redirect after redesign"
  - "lost AI citations after launch"
  - "redesign URL mapping"
  - "AI Overview citation drop"
aioTargetQueries:
  - "Why do website redesigns lose AI Overview and ChatGPT citations right after launch?"
  - "What role does E-E-A-T play in getting into Google AI Overviews?"
  - "Does internal linking put a page in Google AI Overviews?"
  - "My traffic dropped 40% — is Google AI Overviews the reason?"
  - "Does Google publish an ideal page length for AI Overviews?"
  - "Does page authority affect whether Google cites you in AI Overviews?"
  - "How does Google decide which sources to cite in AI Overviews?"
  - "Can I opt out of having my content used in Google AI Overviews?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "google-ai-overviews-the-complete-playbook-for-getting-your-site-cited"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Google AI Overviews"
  - "Google AI Mode"
  - "Google Search Console"
  - "Googlebot"
  - "ChatGPT"
  - "OAI-SearchBot"
  - "OpenAI"
  - "E-E-A-T"
serviceTrack: "ai-visibility"
---
# Why Website Redesigns Lose AI Citations When URLs and Headings Change

Website redesigns lose AI Overview and ChatGPT citations right after launch when the URL or the heading those answers already quote no longer matches the live page. The new design can look sharper on Monday and still disappear from the answer, because Google and ChatGPT are still holding the old address and the old passage.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I've built 600+ automations, with 500+ live, spent 20,000+ hours architecting agentic systems, and saved clients 35,000+ hours. I've been SEO-certified since 2021, and I now run that same work as AEO, AIO, and GEO. A redesign is where that work gets tested, because the shop is still the same business even after the URLs and headings move.

If you still need the full picture of how a site earns a citation in the first place, start with [Google AI Overviews: the complete playbook for getting your site cited](/blog/google-ai-overviews-the-complete-playbook-for-getting-your-site-cited). This page stays on launch week: the URL map, the heading rewrite, and the first weeks after the new addresses go live. A company rename is a different calendar. Editing a live post months later is a different diagnosis.

The owner usually notices the drop in the answer, not in the design file. ChatGPT still names the shop and links a URL that now returns 404. An AI Overview still quotes a sentence that no longer sits under the heading it used to live under. The homepage looks expensive. The citation is pointing at a page that moved.

That moment is urgent for a different reason than a slow SEO dip. A buyer who asked ChatGPT for a drain cleaner, a furnace tech, or a local shop is ready to call. If the cited URL is dead, they bounce to the next named source. The redesign can wait a week. The map cannot.

## The old URL is the address the citation still uses

A citation is a pointer to a specific page. When a redesign changes `/services/drain-cleaning` to `/plumbing/drains`, the old pointer still exists in answers, bookmarks, ads, and other sites until those surfaces recrawl. If the old URL dies with no map, the engine has a quote and nowhere honest to send the person who clicks it.

I've watched owners treat a slug change like a coat of paint. They pick cleaner paths, ship the new theme, and leave the old URLs to 404 because "nobody types those anymore." Buyers don't have to type them. Google already stored them. ChatGPT already cited them. Other sites already linked them. Launch week is when those stored addresses either hop to the new page or fall off the map.

[Google's site-move documentation, last updated August 20, 2026](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), treats URL path changes as a real site move, including a path like `example.com/page.html` becoming `example.com/page.htm`. The same page says a medium-sized site can take a few weeks or more before Google starts showing the new URLs instead of the old ones. That's the lag owners feel as a citation drop in the first days after launch.

The job in that window is simple. Every old URL that still has a matching page should take one permanent hop to that page. Every old URL with no matching page should return a real 404 or 410. Dumping leftover URLs onto the homepage looks tidy in a sitemap and fails the person who asked for drain cleaning.

Trailing slashes count as URL changes too. `/drain-cleaning` and `/drain-cleaning/` can be two addresses if the server treats them that way. Pick one form on the new site, hop the other form to it, and keep the canonical on the form you picked. A redesign that "cleans up" slashes without a hop leaves a second dead address in old citations.

### What a redesign actually changes on launch day

A redesign rarely changes only the colors. The launch usually moves several things at once, and each one can break a stored citation.

- Path and slug, including trailing slashes and `.html` leftovers
- Folder structure, such as `/blog/post-name` becoming `/insights/post-name`
- Title tags and visible H1s
- Section headings that used to hold the quoted sentence
- Internal links in nav, footer, and body copy
- Canonical tags, sitemaps, and hreflang annotations
- Image and PDF URLs that other pages still embed

If those rows move on the same afternoon, crawlers have to relearn the address and the passage together. That's why Google's same site-move page tells owners to change one thing at a time when they can. A new layout plus a new URL scheme plus rewritten headings is three jobs stacked on one launch.

Ads and Google Business Profile links belong on the same list. A paid campaign that still lands on the old service URL will 404 the buyer even if organic recrawl is underway. Update those landing URLs on launch day. The Business Profile website field should point at the live homepage, not a staging host.

### Why a missing map turns a live page into a dead citation

The new page can be live, indexed, and still fail the citation if the old address never points at it. Googlebot can follow a 301. A person clicking an old ChatGPT link cannot follow a 404. Other sites that still link the old URL keep sending people and crawlers into a dead end.

| What happened to the old URL | What the live site does | What the citation usually does |
| --- | --- | --- |
| Same path, new design only | Returns 200 with the same offer | Citation can stay if the quoted passage is still there |
| Path changed, one 301 to the matching page | Old URL hops once, new URL returns 200 | Citation can transfer after recrawl |
| Path changed, no redirect | Old URL returns 404 | Citation points at a dead page until the engine drops it |
| Path changed, hop through two leftover URLs | Crawler spends extra hops | Citation can land on the wrong surviving page |
| Many old URLs dumped on the homepage | Homepage returns 200 | Users and crawlers lose the original offer |

[Google's redirect documentation, last updated November 16, 2026](https://developers.google.com/search/docs/crawling-indexing/301-redirects), says a permanent 301 or 308 tells Google the target should be the canonical URL, while a temporary 302 or 307 keeps the source page as the one Search should show. A redesign that "temporarily" 302s the old service URL is telling Google the old address is still the real page. Use a permanent hop when the move is permanent.

Keep those hops for as long as you can. Google's site-move page says to keep redirects generally at least 1 year, because that's the window Google uses to transfer signals and recrawl links on other sites that still point at the old URLs. From a buyer's side, leaving the hops up indefinitely is the safer default.

Canonical tags have to move with the hop. [Google's canonicalization documentation, last updated August 20, 2026](https://developers.google.com/search/docs/crawling-indexing/canonicalization), says redirects are one of the signals Google uses when it picks the canonical URL, and that a `rel="canonical"` annotation is a hint rather than a rule. After launch, the new URL should carry a self-referencing canonical. The old URL should not keep a canonical that still names itself if that old URL now 301s away.

JSON-LD can lag the visible page. If Organization, LocalBusiness, or Article markup still lists the old `@id` or the old `url`, engines get two addresses for one page. Update those fields in the same launch as the 301. A pretty template with yesterday's URL in the markup is still yesterday's address.

## Heading rewrites erase the passage engines already quote

A redesign often rewrites headings because the old ones looked plain. That's fine for a brochure. It's expensive when an AI Overview or a ChatGPT answer already learned to quote the sentence that sat under the old heading. If the new H2 says "Our Approach" and the old H2 said "How long a drain cleaning takes in Traverse City," the engine lost the label it used to find the passage.

Google doesn't treat a heading as decoration. [Google's title-link documentation, last updated December 10, 2025](https://developers.google.com/search/docs/appearance/title-link), says Google builds the title link from the `<title>` element, the main visual title, heading elements such as H1, `og:title`, and other prominent text. The same page says Google has to recrawl and reprocess the page to notice those updates, which may take a few days to a few weeks. A heading rewrite on launch day starts that clock.

The practical rule is to keep the claim even when the type gets prettier. You can change the font, the spacing, and the photo. Keep the words that answer the question a buyer actually typed. If the old page answered "how much does a furnace tune-up cost," the new page still needs that answer in a heading or in the first sentences under it.

### Keep the claim even when the design changes

Walk the pages that already earn citations or organic clicks before anyone rewrites the headings. Export the current H1, the first H2s, and the first paragraph under each one. After the redesign, check that the same claim still exists in plain HTML on the new URL.

A heading can get shorter without losing the job. "Drain cleaning" can become "Drain cleaning for clogged kitchen and main lines" if the extra words still name the work. "Drain cleaning" should not become "Fresh water, fresh start." The second line is a slogan. The first line is a heading an engine can quote.

I keep a before-and-after heading sheet for every cited page. Left column is the live heading. Right column is the proposed heading. If the right column no longer names the service, the city, or the question, it goes back.

Here's the walkthrough I use on one cited service page. Open the live URL. Copy the H1, the first H2, and the first paragraph. Open the staging URL. Confirm those three blocks still answer the same question. If staging renamed the H1 to the brand slogan, put the service name back before launch. One page done this way is slower than a bulk heading swap, and it's how a citation survives the new theme.

### Title, H1, and the first answer paragraph

The title, the H1, and the first paragraph are the three places a redesign most often "cleans up" the language. They're also the three places a citation is most likely to have come from.

- Keep one clear H1 that names the page.
- Keep the title descriptive, not a brand slogan with the service buried at the end.
- Keep the first paragraph answering the page's main question in plain sentences.
- Keep the quoted fact, price range, or process step if that fact is still true.
- Keep the byline and the date if the page is an article.

[Google's helpful-content documentation, last updated October 5, 2026](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), asks whether the main heading or page title provides a descriptive, helpful summary of the content. That's the test after a redesign. If a stranger can read the new H1 and know what the page is for, the heading survived. If they have to scroll to guess, the heading rewrite went too far.

Section headings matter for the same reason. An Overview or a ChatGPT answer often lifts a sentence that sat under a specific H2. If that H2 becomes "Why homeowners love us," the sentence under it may still be true, and the engine has a harder time matching the old quote to the new page. Keep the question-shaped or job-shaped heading when that heading is what the citation used.

Jump links and on-page tables of contents also break when heading IDs change. That's a smaller issue than a dead URL, and it still matters for a buyer who lands mid-page from an old link. If the old page used `#pricing` and the new page renamed that block, add the old ID back or hop the fragment if your stack can do it.

## Does internal linking put a page in Google AI Overviews?

**No. Internal linking helps Google find and understand a page, and it does not by itself put that page in an AI Overview.** A page still has to be indexed and eligible to show with a snippet, and Google still chooses which sources support the answer. After a redesign, broken internal links make that harder, because the new URLs can sit on the site with no path from the pages Google already crawls.

[Google's link documentation, last updated December 10, 2025](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), says Google uses links as a signal for relevancy and to find new pages to crawl. The same page says every page you care about should have a link from at least one other page on your site. That's discovery and context. It isn't a ticket into an Overview.

A redesign is when internal links break in bulk. Nav items still point at old slugs. Body copy still says "see our drain page" and links `/services/drains` after that URL started 301ing. Footer links still use the staging path. Google can often follow a single hop. The page still looks unfinished to a crawler that keeps hitting leftover addresses, and the new URL takes longer to look like the real page.

### Links help discovery after the new URLs go live

Once the new URLs return 200, update every internal link to the new address. Don't leave the site leaning on redirects for its own navigation. Google's site-move page tells owners to change internal links from the old URLs to the new URLs as part of the move. That's the difference between a site that moved and a site that still talks to itself in the old language.

Anchor text still matters after the redesign. "Drain cleaning" tells a crawler more than "click here." If the new nav uses icons with no text, add a real text link somewhere on the page so the destination has a name.

### What a redesign does to the old internal graph

The old site had a graph: homepage to services, services to cities, articles to the service they support. A redesign that rebuilds nav from scratch can orphan the pages that used to earn citations. The URL is live. Nothing on the new site points at it.

Check three layers before launch.

- Primary nav and footer
- In-body links on the top service and article pages
- HTML sitemap or hub pages if the site uses them

Then crawl the new site and list every 200 URL with zero inbound internal links. Those orphans are the pages most likely to vanish from answers even when the redesign kept their copy.

If a cited page has zero internal links after launch, put at least one descriptive link back before you ask Google to recrawl. Discovery is the part you control. The Overview decision stays with Google.

Google's link documentation also says a crawlable link is generally an `<a>` element with an `href`. A redesign that turns service cards into clickable `div` blocks can hide those pages from crawlers even when the URLs still return 200. Keep real anchors in the nav, the footer, and the body. The cards can sit on top of those anchors. They shouldn't replace them.

If the new theme loads links only after JavaScript runs, check the rendered HTML. Some crawlers fetch the first HTML and never see a click handler. A cited service page that only appears after a script runs is a weak citation target.

## Trust still has to show up on the new URL

E-E-A-T still matters after a redesign because Google's systems look for experience, expertise, authoritativeness, and trust when they decide which pages are helpful enough to rank and cite. A prettier template doesn't carry those signals by itself. The new URL has to show who wrote the page, why the shop can do the work, and where a buyer can check that the business is real.

[Google's helpful-content documentation, last updated October 5, 2026](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), says trust is the most important of those aspects, and that E-E-A-T itself isn't a specific ranking factor. Google's systems use a mix of factors that can identify content with strong E-E-A-T, with extra weight on topics that can affect health, money, or safety. A redesign that strips the author box, the license line, or the About page link is stripping the clues those systems use.

I wrote the longer trust picture in [brand authority and E-E-A-T: why AI trusts some sites over others](/blog/brand-authority-and-e-e-a-t-why-ai-trusts-some-sites-over-others). This launch page stays narrower. The question is whether the redesigned URL still carries the same proof the old URL carried.

### Author, about, and proof on the redesigned URL

Walk the new templates with the old pages open beside them. If the old article had a byline, the new article needs a byline. If the old service page named the license, the insurance, or the years in the trade, the new service page needs those facts in the HTML, not only in a photo of a truck.

- Byline that leads to a real author or owner page
- About page linked from the header or footer
- Contact details that match Google Business Profile
- License, insurance, or certification lines where the trade requires them
- Original photos or job notes that show first-hand work
- Dates on articles that changed because the content changed

Google's same helpful-content page asks whether it's self-evident who authored the content, and whether bylines lead to further information about the author. A redesign that replaces a named owner with "Staff" makes the page harder to trust, even if the layout looks more expensive.

### What a template swap can quietly delete

Page builders love reusable blocks. Those blocks are also how proof disappears. The old page had a review quote, a service-area list, and a short "how we price this job" section. The new template has a hero, three icons, and a contact form. The shop is the same. The page no longer shows why anyone should believe it.

Keep a proof checklist for every cited URL.

| Proof on the old page | Still on the new page? | If it's missing |
| --- | --- | --- |
| Named author or owner | Yes / No | Restore the byline and author page |
| About and contact paths | Yes / No | Put the links back in header or footer |
| License, insurance, or certification | Yes / No | Put the fact in visible HTML |
| Service area and offer details | Yes / No | Restore the specifics a buyer needs |
| Original photos or job notes | Yes / No | Keep first-hand evidence, not stock filler |

Trust after a redesign is a carry-forward job. The new URL has to look like the same business that earned the old citation.

YMYL pages need extra care on launch week. Google's helpful-content page says its systems give even more weight to strong E-E-A-T on topics that can affect health, money, or safety. A medical, legal, financial, or home-safety page that loses the reviewer name, the license line, or the cited source in a template swap is a bigger trust hit than a brochure page that lost a stock photo.

Don't invent a new author to fill the empty byline. If the old page was written by the owner, keep the owner. If a licensed tech reviewed it, keep that name. A redesign is a bad week to add a made-up expert.

## My traffic dropped 40% after the redesign. Is Google AI Overviews the reason?

**A 40% traffic drop right after a redesign is more often a URL, heading, or indexing problem than proof that AI Overviews suddenly took the clicks.** Check Search Console for 404s, redirect errors, and pages that fell out of the index before you blame the Overview. If impressions held and clicks fell on queries that now show an Overview, then the Overview is part of the story. If impressions and indexed pages both fell on launch day, the redesign broke the address.

I already wrote the broader diagnosis in [did Google AI Overviews cause your traffic drop](/blog/did-google-ai-overviews-cause-your-traffic-drop-how-to-tell). Use that page when the site didn't just launch a new design. Use this page when the drop lines up with the redesign date, because that's when URL and heading changes are the first suspects.

Google's site-move documentation says ranking can fluctuate while Google recrawls and reindexes a site, and that a medium-sized site can take a few weeks or more to show the new URLs. A drop in week one is expected if the map is incomplete. A drop that lasts past the recrawl window means something on the new site is still wrong.

### Separate a launch break from an Overview shift

Put the dates on one sheet. Launch day. First 404 spike. First day the new URLs show impressions. First day ChatGPT still cites an old URL. Then compare Search Console for the 28 days before launch and the 28 days after.

| Signal after launch | More likely cause | First check |
| --- | --- | --- |
| Indexed pages drop, 404s rise | Missing redirects or leftover noindex | URL Inspection on the old cited URLs |
| Impressions drop on the old URLs, new URLs not rising yet | Recrawl lag after a real move | Sitemap of new URLs, wait and recrawl |
| Impressions hold, clicks fall, Overview appears | Answer taking the click | Query list where the Overview now shows |
| ChatGPT still cites the old URL | Old address still in the answer index | Fetch the old URL and confirm the 301 |
| Only one section dropped | That section's headings or URLs changed | Heading sheet and URL map for that section |

Don't treat 40% as a magic Overview number. It's the size of the drop the owner noticed. The cause is in the dates and the status codes.

If the drop started two weeks before launch, the redesign isn't the first suspect. Check whether an Overview started showing on the money queries, or whether a core update landed. If the drop started the morning after launch, start with the URL map. Dates first, then copy.

### What to pull from Search Console in the first week

Search Console won't show every ChatGPT citation. It will show whether Google can still find the pages.

- Pages report: which URLs lost impressions
- Indexing report: 404, redirect error, soft 404, crawled not indexed
- Sitemaps report: whether the new sitemap is being read
- URL Inspection: live test of the old cited URL and the new URL
- Generative AI performance, if the property has it: which pages still appear in AI Overviews and AI Mode

If the old cited URL returns 404 in the live test, fix the hop before you rewrite more copy. Copy can't recover a citation that points at a dead address.

Analytics can lag Search Console, and both can lag ChatGPT. A GA4 session drop on launch day can be a tracking snippet that didn't make it into the new theme. Check that the analytics tag is on the new pages before you treat the traffic number as a citation number. Then check server logs for Googlebot and OAI-SearchBot hitting the old URLs. If those bots are still requesting the old paths, the hops have to work.

## Google never published an ideal page length for AI Overviews

Google does not publish an ideal page length for AI Overviews. [Google's helpful-content documentation, last updated October 5, 2026](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), asks whether you're writing to a particular word count because you heard Google has a preferred word count, and the answer on that page is no. A redesign that cuts a 1,400-word service page down to 180 words of slogans can still lose the citation, because the passage the engine used to quote is gone. Padding the page to chase a number doesn't earn the citation either.

The useful length is the length that still answers the question. If the old page explained the process, the price factors, the service area, and the proof, the new page needs those same jobs done. It can do them in tighter prose. It can't do them with a hero line and three icons.

### Keep the answer dense enough to quote

Engines quote passages. A passage needs a clear claim, a supporting fact, and enough context that the sentence still makes sense when it's lifted. After a redesign, read the new page as if you only get two sentences from it. If those two sentences don't answer the buyer's question, the page got too thin.

Keep these blocks on cited pages.

- The direct answer in the first paragraph
- The service, city, or product named in plain words
- The constraint a buyer cares about, such as timing, price factors, or what's included
- One proof point that belongs to this shop
- A next step that matches the page

If any of those five blocks disappeared in the redesign, put it back before you worry about the word count. A short page that still answers can keep a citation. A long page that lost the answer usually cannot.

That's a content job. It isn't a word-count job.

A service page that used to explain what's included, what changes the price, and which towns you cover can lose a citation even if the new page is still 900 words of brand story. Count the jobs the old page did. Then check that the new page still does those jobs in sentences an engine can quote.

### Don't pad a redesigned page to chase a number

I've seen redesigns go the other way too. Someone heard that AI likes long pages, so the new template adds FAQ filler, city-name paragraphs, and a second "why choose us" block that repeats the first. The page gets longer. The answer gets harder to find.

Google's helpful-content page also warns against adding or removing a lot of content mainly because you believe it will make the site look fresh. A redesign already asks crawlers to relearn the URLs. Don't also bury the quoted passage under new filler in the same week.

If the old page was thin and never got cited, a redesign is a fair time to add the missing answer. Add the answer. Don't add length for its own sake.

FAQ blocks are useful when they answer leftover buyer questions. They become padding when every redesigned page gets the same eight generic questions. Keep FAQs that belong to that service. Drop the ones that only exist to make the page look complete.

A cited page can also get shorter if the old version repeated itself. Cut the repeat. Keep the claim, the constraint, and the proof. That's a tighter page with the same job.

## The launch map that keeps the old citation alive

The launch map is a list of every old URL that still matters, the new URL it should become, and the heading and first paragraph that have to survive the move. Without that list, the redesign is a visual project. With that list, it's a citation project that happens to include a visual project.

Google's site-move documentation tells owners to prepare a URL mapping from current URLs to the new format, then redirect the old URLs to the new ones. Start with the URLs that already earn clicks, citations, or external links. Those are the pages a buyer or an engine already knows.

I covered leftover hop stacks in [how redirect chains make AI cite the wrong service page](/blog/redirect-chains-make-ai-cite-wrong-page). This launch map is the step before those chains form. Each old URL should point once at the matching new URL, and the new URL should return 200 with the offer in the HTML.

### Build the map before anyone flips the new theme live

Pull the old URL list from the sitemap, Search Console, analytics, and the CMS. Then mark each URL.

- Cited or high-click pages first
- Service and location pages next
- Articles that support those services
- PDFs, images, and other files other pages still use
- Dead offers that should 404 or 410, not hop to the homepage

For each kept URL, write the new path, the H1, and the first paragraph. If the new path is the same, say so. Same-path redesigns still need the heading check. Changed-path redesigns need the heading check and the 301.

| Old URL | New URL | Hop | H1 kept? | First paragraph still answers? |
| --- | --- | --- | --- | --- |
| `/services/drain-cleaning` | `/plumbing/drain-cleaning` | 301 | Yes | Yes |
| `/blog/furnace-tune-up-cost` | `/blog/furnace-tune-up-cost` | None | Yes | Yes |
| `/old-offer` | None | 410 | n/a | n/a |
| `/contact-us` | `/contact` | 301 | Yes | Yes |

Don't invent a destination for a page you deleted. Google's site-move page says redirecting many old URLs to one irrelevant destination such as the homepage can confuse users and might be treated as a soft 404. If two old pages were merged into one real page, hop both old URLs to that merged page.

Keep the map in a sheet the developer and the owner can both read. Column one is the old URL. Column two is the new URL. Column three is the hop. Column four is the H1. If a cited URL is missing from that sheet on launch morning, stop and add it. Shipping the theme without that row is how a live page becomes a dead citation.

### What to test before the new URLs go live

Test the map on staging if you can, then test it again on production the hour you launch.

- Old cited URL returns one 301 or 308 to the matching new URL
- New URL returns 200
- Canonical on the new URL points at itself
- Title, H1, and first paragraph still name the offer
- Internal links on the new site use the new URLs
- Sitemap lists the new URLs
- robots.txt and leftover staging `noindex` tags are gone
- ChatGPT and Google can still fetch the page without a login wall

Google's site-move page also tells owners to remove `noindex` or robots.txt blocks that were only needed during the migration. A redesign that ships with the staging block still on is a self-inflicted citation drop. The page can look perfect in a browser and still be invisible to the crawler.

Submit the new sitemap in Search Console after launch. Google's same page says that helps Google learn the new URLs. Then request indexing on the cited pages that changed path.

Image and PDF URLs belong on the same map. Google's site-move page tells owners to include images, videos, JavaScript, and CSS in the move, because those files may already get traffic or links. A redesign that relocates `/wp-content/uploads/` without hops can break pages that still embed the old file, and those broken embeds make the cited page look unfinished.

If the site uses hreflang, update those annotations to the new URLs too. Google's site-move page lists that as part of preparing the new site. A language or region alternate that still points at the old path is another leftover address.

Staging hosts should stay blocked until launch, then open. The failure I see most often is the reverse: production ships with the staging `noindex` still in the theme. URL Inspection on the homepage and on one cited service page will catch that in a minute.

Ask a second person to click five old cited URLs from a phone on launch afternoon. If any of those five 404, the map isn't done. Owners catch misses that a sitemap crawl can skip, because they know which pages actually bring calls.

## The first 30 days after the new URLs go live

The first 30 days are a recrawl window. Google's site-move documentation says the move happens per URL, and that Googlebot has to visit the old and new URLs. Some pages will transfer in days. Others will lag. Your job in that month is to watch the map, fix the misses, and keep the quoted passages stable while the engines catch up.

Don't launch a second heading rewrite in week two because the first week looked quiet. Give the recrawl time to see the page you meant to ship. If a cited URL is 404ing, fix that immediately. If the URL is 200 and the passage is intact, wait and measure.

Tell whoever answers the phone that old links may still be circulating. A buyer can land from an old ChatGPT citation, an old ad, or an old directory listing. If the hop works, they still reach the right page. If someone on the team "cleans up" those hops in week two, the citation drop comes back.

### A 30-day watch list

| When | What to check | What "good" looks like |
| --- | --- | --- |
| Launch day | Old cited URLs, new 200s, sitemap, noindex | One hop, matching page, no staging blocks |
| Day 2 to 3 | Search Console 404s and redirect errors | No spike on URLs that should have mapped |
| Day 7 | Impressions on new URLs, ChatGPT spot check | New URLs starting to appear, old URLs hopping |
| Day 14 | Heading and passage still intact | No second rewrite, proof still on the page |
| Day 30 | Citations and clicks vs the pre-launch sheet | New URLs carrying the queries the old URLs carried |

Spot-check ChatGPT and Google with the same questions the old pages used to answer. Ask for the service, the city, and the shop name. Write down the URL that comes back. If the answer still shows the old URL, fetch that URL and confirm it hops to the new page. If the answer shows no URL from your site, check whether the new page is indexed and whether the passage still answers the question.

[OpenAI's crawler documentation](https://developers.openai.com/api/docs/bots) says OAI-SearchBot is used to surface websites in ChatGPT search features, and that sites opted out of OAI-SearchBot will not be shown in ChatGPT search answers. A redesign that accidentally blocks that crawler, or that leaves the old URL dead, can drop a ChatGPT citation even when Google is already recrawling the new page.

### What to leave alone until the map holds

Leave the company name alone unless a rename is actually scheduled. Leave unrelated articles alone unless their URLs changed. Leave the citation diagnosis for a later edit cycle if the launch map is still leaking 404s. Fix the address first. Then fix the passage. Then wait for recrawl.

Keep a one-page launch log. Write the launch date, the cited URLs, the new URLs, the date you submitted the sitemap, and the date each old URL started hopping cleanly. That log is what you check against Search Console and ChatGPT for the next 30 days.

Server logs help when Search Console is quiet. Look for Googlebot and OAI-SearchBot on the old paths. A 301 in the log is the hop working. A 404 in the log is a hole in the map. A 200 on an old path after launch means the old page is still being served, which can split the citation across two URLs.

Don't change the quoted passage again during those 30 days unless the fact itself changed. Recrawl needs a stable page. If the price, the service area, or the process changed for a real business reason, update it and note the date in the log. If the only reason is that the new copy "sounds more premium," leave it until the map holds.

## Frequently Asked Questions

### Does page authority affect whether Google cites you in AI Overviews?

**Yes. Page and site authority still affect whether Google cites you, because AI Overviews are rooted in Google's core Search ranking and quality systems.** A redesign that drops internal links, breaks redirects, or strips proof can weaken the page Google already trusted. Authority doesn't guarantee a citation. A broken URL can lose one you already had. Keep the hops and the proof on the new page so the authority you already earned has somewhere to land.

### Why does Google sometimes cite low-authority sites in AI Overviews?

**Google sometimes cites a lower-authority site when that page has the clearest matching passage for the query.** A small shop page that still answers the question in plain HTML can beat a bigger site whose redesigned page buried the answer. After a launch, keep the matching passage on the new URL so a clearer page from someone else doesn't take the slot. The citation follows the page that still answers, not the site with the newest theme.

### How do I optimize my content for Google AI Overviews?

**Optimize for AI Overviews by keeping the page indexed, snippet-eligible, and clear enough that a quoted passage still answers the query after the redesign.** Map old URLs, keep descriptive headings, and leave the proof on the page. There is no separate Overview schema you have to add for a redesign to keep a citation. After launch, recrawl the cited URLs and confirm the new page still returns 200 with that passage in the HTML.

### How do Google AI Overviews affect local business visibility?

**AI Overviews can answer a local question on the results page and cite the shop whose page still matches the service and the place.** If a redesign changes `/traverse-city-drain-cleaning` and the new page never names the city, the local citation has less to hold onto. Keep the city, the service, and the Business Profile details on the live URL. A local buyer who asked for a nearby shop needs that match more than a new hero photo.

### How do I write content that Google AI Overviews will use?

**Write a direct answer first, then support it with the facts a buyer needs, in headings and paragraphs that still name the job.** After a redesign, don't replace that answer with a slogan. Google can only quote a passage that still exists on a page it can fetch. If the old first paragraph answered the question, keep that answer even if the surrounding layout changes.

### What types of content get pulled into Google AI Overviews?

**Google pulls pages that are indexed, eligible to show with a snippet, and useful for the question, including service pages, explainers, and local pages with clear facts.** A redesign doesn't change those types. It changes whether the same page still has a live URL and a quotable passage. Thin template pages with no answer are the ones that fall out. Keep the page type honest: a service page should still sell the service after the redesign.

### How does Google decide which sources to cite in AI Overviews?

**Google decides citations from its Search index, using ranking and quality systems to retrieve pages and then showing links that support the generated answer.** [Google's generative AI controls documentation, last updated November 24, 2026](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), treats Search generative AI features as part of Google Search, with page-level controls such as `nosnippet` able to keep content from being used as a direct input. A redesign that 404s the old URL takes that page out of the running until the new URL is recrawled. The engine can't cite a passage it can no longer fetch.

### Can I opt out of having my content used in Google AI Overviews?

**Yes. You can opt out with page-level preview controls such as `nosnippet`, with `noindex`, or with the Search generative AI control in Search Console.** [Google's robots meta tag documentation, last updated March 24, 2026](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), says `nosnippet` applies to AI Overviews and AI Mode and prevents the content from being used as a direct input for those features. [Search Console Help, rolled out worldwide by August 31, 2026](https://support.google.com/webmasters/answer/16908024?hl=en), says the Search generative AI control can exclude a site's links and content from those features. Don't leave a staging `nosnippet` on a page you still want cited after launch. Check the live HTML, not the staging checklist.

### Are Google AI Overviews here to stay or will they go away?

**AI Overviews are a live Google Search feature, and site owners should treat citation work as ongoing rather than wait for the feature to disappear.** A redesign still has to keep URLs and passages intact because those answers are already sending buyers to named sources. If Google changes the surface later, a clean URL map and a clear page still help classic results and ChatGPT. Launch week is a bad time to bet that the citation surface will vanish before the recrawl finishes.

## Keep the launch notes in your inbox

I send one email a week with one AI visibility breakdown from the work I actually run, including the launch checks that keep a redesigned site citable. If you want the next one, join the newsletter on the [contact page](/contact). New posts also land in the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. Sign up there if you want the next launch checklist in your inbox. Bring the URL map with you if a redesign is already on the calendar. The citation work starts before the new theme goes live.
