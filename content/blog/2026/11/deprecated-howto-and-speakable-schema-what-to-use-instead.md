---
title: "Deprecated HowTo and Speakable Schema: What to Ship on Service Pages Instead"
slug: "deprecated-howto-and-speakable-schema-what-to-use-instead"
date: "2026-11-14"
lastModified: "2026-11-14"
author: "William Spurlock"
readingTime: 32
categories:
  - "AI Visibility"
  - "Schema, Structured Data & Entity SEO for AI"
tags:
  - "HowTo schema"
  - "Speakable schema"
  - "deprecated schema"
  - "service page structured data"
  - "FAQPage"
  - "Organization schema"
  - "AI visibility"
  - "AEO"
featured: false
draft: false
excerpt: "Google dropped HowTo rich results in 2023, and Speakable still serves news speakers. Ship visible steps, Organization, and honest FAQ on service pages instead."
coverImage: "/images/blog/deprecated-howto-and-speakable-schema-what-to-use-instead.png"
coverImageAlt: "A blank cream service card and brass seal sit centered on dark slate, with a retired checklist card and a silent speaker cone beside them."
seoTitle: "HowTo and Speakable Schema in 2026 | William Spurlock"
seoDescription: "Google retired HowTo rich results in 2023. Speakable still serves news speakers. Ship visible steps, Organization, and honest FAQ on service pages instead."
seoKeywords:
  - "deprecated HowTo schema"
  - "Speakable schema 2026"
  - "what to use instead of HowTo schema"
  - "service page structured data"
  - "FAQPage after rich results ended"
  - "Organization schema service pages"
  - "Search generative AI control"
aioTargetQueries:
  - "Why did Google deprecate HowTo schema and what structured data replaces it for AEO?"
  - "What is Speakable schema and does it affect AI or voice search?"
  - "Does Product schema affect ecommerce AI visibility?"
  - "Does the Search generative AI control block AI Overviews even when schema is valid?"
  - "How do I use HowTo schema to get cited in AI answers?"
  - "How does structured data help AI understand my website?"
  - "Does FAQ schema still matter for AI visibility in 2026?"
  - "What schema types are most important for AI search in 2026?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Google Search Central"
  - "Google Search Console"
  - "schema.org"
  - "HowTo"
  - "Speakable"
  - "FAQPage"
  - "Organization"
  - "LocalBusiness"
  - "Product"
  - "Google AI Overviews"
  - "Google AI Mode"
  - "ChatGPT"
serviceTrack: "ai-visibility"
---
# Deprecated HowTo and Speakable Schema: What to Ship on Service Pages Instead

Google deprecated HowTo schema because HowTo rich results stopped showing on September 13, 2023, and a service page in late 2026 should ship visible numbered steps, Organization or LocalBusiness markup, and a real FAQ in the HTML. Speakable is a separate leftover. Google still documents it as beta for English news on U.S. Google Home speakers, so it does not belong on a plumbing, HVAC, or studio service page as an AI citation switch.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I run the studio as a solo operator, so the person who writes the service-page markup is the person who answers when a plugin still prints HowTo. The receipts behind this work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients.

The type catalog and the broader entity job live in [schema, structured data, and entity SEO as the technical core of AI visibility](/blog/schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility). This spoke stays on the late-2026 cleanup: HowTo is gone as a Search feature, Speakable never left the news-speaker lane, and the service page needs replacements a buyer can actually read. An older explainer on this site, [how structured data helps AI understand and cite your business](/blog/how-structured-data-helps-ai-understand-and-cite-your-business), still treats HowTo as a citation magnet and Speakable as a forward-looking signal. Those two rows are stale. The examples below use `example.com`. That host is a stand-in, not a client.

Most owners find this after a plugin update or an agency checklist from 2022. The service page looks finished. The JSON-LD still describes a how-to card Google no longer shows, or a speakable selector aimed at a speaker that was never going to read a drain-cleaning offer. That is the ticket this page is for.

I open the live URL first, not the plugin preview. I read the first screen, I open View Source, and I look for `HowTo`, `speakable`, and `Product` on a page that sells a visit. If those types are there, I treat them as leftovers until the visible page proves otherwise. A green plugin badge is not the sitting.

## Google retired HowTo rich results and left the type with no Search job

Google stopped showing How-to rich results on desktop and mobile as of September 13, 2023, and the next day it removed the How-to structured data documentation because that result type was deprecated. The markup can still sit in the page. It no longer buys a how-to card in Search, and it is not a published AEO replacement for the steps a buyer needs to see.

[Google's Search Central blog, posted August 8, 2023 and updated September 14, 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes), is the primary record. The August note first limited How-to rich results to desktop. The September update said that as of September 13, Google Search no longer shows How-to rich results on desktop, which meant the result type was deprecated. Google also said it would drop How-to support in the Rich results test in 30 days, and Search Console API support in 180 days.

[Google's documentation changelog for September 14, 2023](https://developers.google.com/search/updates) records the follow-through. It removed the How-to rich result case study because the feature was deprecated. It removed the How-to structured data documentation because the rich result was no longer shown on desktop or mobile. If you open the old How-to docs URL today, you land on that changelog, not on an implementation guide.

The same 2023 post told site owners they could drop unused structured data, and that there was no need to rip it out in a panic. Unused markup does not cause problems for Search, and it also has no visible effect. I still take HowTo off a service page when I touch the template, because a dead type trains the next plugin, the next freelancer, and the next checklist to keep shipping it.

| Date | What Google published | What a service page should do now |
| --- | --- | --- |
| August 8, 2023 | How-to rich results limited to desktop | Stop treating HowTo as a mobile visibility play |
| September 13, 2023 | How-to rich results stop on desktop too, and the type is deprecated | Stop expecting a how-to card from `HowTo` JSON-LD |
| September 14, 2023 | How-to docs and case study removed | Stop sending people to a guide Google no longer hosts |
| May 7, 2026 | FAQ rich results stop appearing in Google Search | Stop selling FAQ markup as a SERP accordion |
| June 15, 2026 | FAQ rich result documentation removed | Keep visible Q&A for people and extractors, not for a retired rich result |

schema.org still lists [HowTo](https://schema.org/HowTo) as instructions that explain how to achieve a result by performing a sequence of steps. That vocabulary page is not a Google Search feature. A type can exist on schema.org and still have no rich result, no docs page, and no job on a local service URL.

I still get asked whether Bing or another engine kept How-to cards after Google dropped them. That is a different product question, and I do not staff a service-page template around a maybe. The job on williamspurlock.com is getting found and recommended by AI, and the Google record is the one that actually retired the rich result. Visible steps still help any engine that quotes HTML. A retired Google type is not the way to chase that quote.

### Why the 2023 deprecation still matters in November 2026

Three years is long enough for a dead feature to become folklore. I still open service sites where the theme prints `HowTo` because a 2021 tutorial said how-to queries love step markup. The visible page may not even show those steps. Google's [general structured data guidelines, last updated July 10, 2026](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), say not to mark up content that is not visible to readers, and not to mark up misleading content. Hidden HowTo steps fail that rule even before you ask whether the type still has a Search appearance.

The folklore also mixes HowTo with FAQ. FAQ rich results lasted longer, first limited to well-known government and health sites in August 2023, then gone for everyone starting May 7, 2026. [Google's May 8, 2026 changelog entry](https://developers.google.com/search/updates) added the deprecation notice. The June 15, 2026 entry removed the FAQ documentation because the feature is no longer shown. A service page in November 2026 is working after both of those Search appearances ended.

### What "deprecated" means for leftover markup

Deprecated here means Google no longer shows the rich result and no longer documents the feature. It does not mean leftover HowTo JSON-LD will get the site banned by itself. Google said unused structured data has no visible effect. The cost is wasted template work, a mismatch risk if the steps in the markup are not on the page, and a false sense that the service URL is "set up for AI" because a script tag mentions steps.

I treat leftover HowTo the way I treat a retired phone number in the footer. It may not crash the site. It still tells a machine, and a future vendor, the wrong story about what the page is for.

When I inherit a WordPress or hosted-builder site, I look in three places before I rewrite copy. The SEO plugin may still have a How-to schema toggle. The theme may print a default HowTo block on every service template. A tag manager container may inject the same block after the page loads. I turn those emitters off, then I put the real steps in the body if the job actually has a sequence.

| Where leftover HowTo hides | What I look for | What I do |
| --- | --- | --- |
| SEO plugin schema tab | A How-to or HowTo type on service templates | Turn the type off for those templates |
| Theme service layout | A JSON-LD block with `HowToStep` items | Remove the block from the layout |
| Tag manager Custom HTML | A pasted HowTo script from an old checklist | Delete the tag |
| Page builder widget | A how-to schema widget with no visible steps | Delete the widget output |

## How do I use HowTo schema to get cited in AI answers?

**You don't. Google deprecated HowTo rich results in September 2023, removed the How-to documentation, and has published no HowTo requirement for AI Overviews or AI Mode.** Put the real steps in the visible HTML, name the business with Organization or LocalBusiness, and keep any remaining HowTo block from describing steps a reader cannot see.

That answer is the opposite of the stale how-to advice still sitting in older AEO checklists. Those checklists tell you to add `HowTo` to any page with a numbered procedure, then expect AI engines to cite the steps verbatim. Google's own record does not support that promise. The How-to rich result is deprecated. The docs URL no longer hosts an implementation guide. [Google's guide to optimizing for generative AI features, last updated December 2, 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), says structured data isn't required for generative AI search, and that there's no special schema.org markup you need to add.

I still want the steps on the page. A buyer asking how a furnace tune-up works needs the sequence in sentences they can read. ChatGPT, Perplexity, and Google AI Overviews can quote visible steps. They do not need a retired rich-result type to find a numbered list that is already in the HTML.

### What the old HowTo recipe actually asked for

The retired Google guide wanted a `HowTo` node with a name, a list of `HowToStep` items, and steps that matched the page. That recipe made sense when Search showed a how-to card. After September 2023, the same JSON-LD is a labeled copy of steps that should already be visible. If the steps are visible, the page can stand on the HTML. If the steps are not visible, the markup is a guideline problem.

| Old HowTo habit | What it assumed | What I ship on a service page now |
| --- | --- | --- |
| Add `HowTo` to every "how we work" block | Search will show a step card | Visible numbered steps in the body |
| Hide steps in JSON-LD only | Machines will cite what people cannot see | Steps in the HTML, markup only if it matches |
| Use HowTo on a sales page with no procedure | A service offer is a how-to | Offer, area, proof, and a real FAQ |
| Keep HowTo because schema.org still lists it | Vocabulary equals a Google feature | schema.org can list a type Search no longer shows |

### Why citation still depends on the visible page

[Google's generative AI guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says a page must be indexed and eligible to be shown in Google Search with a snippet before it can appear in generative AI features. It also says the site must be included in Search generative AI features in Search Console. None of those gates mention HowTo. A service page that hides its process in a script tag and shows a slogan in the body is asking an extractor to quote the slogan.

I write the first two sentences of the service page as the answer: what the job is, who it is for, and the next step to book or call. Then I put the real sequence under a plain heading. That is HowTo-shaped content without HowTo schema. The shape helps a person. The retired type does not.

A before-and-after on a real service URL is usually boring, which is what I want. Before, the hero says the shop is trusted, and the JSON-LD lists five hidden steps. After, the hero says the shop replaces water heaters in Grand Traverse County, the five steps sit under a plain heading, and the HowTo block is gone. The page got shorter in the script tag and clearer in the HTML.

| Before | After |
| --- | --- |
| Hero slogan, no service area | Hero names the job and the area |
| Five HowTo steps only in JSON-LD | Five visible steps in the body |
| FAQ questions only in markup | FAQ questions and answers on the page |
| Speakable on the marketing summary | Speakable removed from the service template |

## Visible numbered steps on the service page do the HowTo job

The replacement for HowTo on a service page is a visible sequence a buyer can follow, written in the same words the crew actually uses. Put the steps in the HTML, keep each step to one action, and make sure the first screen already says what happens after someone calls. Markup can wait until the page itself is honest.

I see the same thin pattern on trade sites. The hero says "quality service you can trust." The JSON-LD lists five HowTo steps about scheduling, diagnosis, repair, cleanup, and follow-up. A person never sees those five steps. An answer engine that quotes the page has a slogan and a hidden list that disagree. I delete the hidden list and put the five steps on the page.

[Google's generative AI guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) asks for content organized with paragraphs, sections, and headings that people can navigate. It also says there is no requirement to chunk a page into tiny pieces for AI. A short numbered list is for the buyer who wants to know what the visit looks like. It is not a hack for a retired rich result.

### What a usable service-page sequence looks like

A usable sequence names the job, the constraint, and the handoff. For a water-heater replacement page, that can be as plain as this:

1. You call or send the form with the unit type and the leak or no-hot-water symptom.
2. I confirm the service area and the soonest window.
3. The tech inspects the unit, the venting, and the shutoff before quoting the swap.
4. You approve the price before any replacement starts.
5. The old unit comes out, the new unit goes in, and you get the warranty papers before the tech leaves.

Those five lines do more for citation than a `HowTo` block that repeats them in JSON. A person can read them. A crawler can extract them. The office can keep them honest when the process changes.

| Page element | Belongs on the service URL | Does not belong there |
| --- | --- | --- |
| Visible numbered steps | Yes, if the job really has a sequence | A fake 12-step list written for a snippet |
| Price or "quoted after inspection" | Yes, in the words the office uses | A made-up starting price the crew will not honor |
| Service area | Yes, cities or counties you actually cover | A statewide claim for a two-truck shop |
| HowTo JSON-LD | No, the Search feature is deprecated | Hidden steps that never appear in the body |
| Speakable selectors | No, unless the page is English news in the documented scope | A marketing paragraph marked for a speaker |

### Keep the steps and the offer on the same URL

A how-to article and a service page are different jobs. The article can teach a homeowner how to reset a disposal. The service page sells the visit when that reset is not enough. If the service URL only teaches, the citation may land on a DIY answer and skip the business. If the article only sells, the reader who wanted the reset leaves. I keep the teaching steps on the guide and the job steps on the service page, and I link them in the body so a person can move from one to the other.

The parent pillar already covers which schema types exist. This section is only the process replacement: write the steps where a buyer can see them, then stop asking HowTo markup to do that job.

I also keep the step list short enough that a person can finish it. Five honest steps beat twelve padded ones written to look complete. If a step depends on an inspection, I say that. If the price is quoted after the tech sees the unit, I say that too. Fake certainty in a numbered list is worse than a shorter list the office can stand behind.

### What stays out of the step list

The step list keeps promises the calendar can keep, and it names a trip fee the office always charges. A DIY step that talks a homeowner into a gas repair they should not do stays off the page. The service page can say when to stop and call. That sentence belongs in the HTML, next to the phone number, not in a retired HowTo block.

## What is Speakable schema and does it affect AI or voice search?

**Speakable schema marks sections of an Article or WebPage for text-to-speech on Google Assistant news answers, and it does not control ChatGPT, Perplexity, or Google AI Overview citations.** Google still documents it as beta for U.S. users with Google Home set to English, aimed at English news publishers. A local service page should leave it off.

[Google's Speakable documentation, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/speakable), is still live, and it still says the feature is beta and subject to change. The `speakable` property identifies sections best suited for audio playback using text-to-speech. Google Assistant uses it to answer topical news queries on smart speaker devices, returning up to three articles and reading the marked sections aloud. The documented availability is users in the U.S. with Google Home devices set to English, and publishers that publish content in English.

That is a news-speaker feature. It is not a service-page feature, and it is not a ChatGPT Voice feature. I wrote the spoken-recommendation job separately in [whether a business can show up when someone asks ChatGPT out loud](/blog/can-your-business-show-up-when-someone-asks-chatgpt-out-loud). Speakable does not put a shop name on that shortlist.

### What Google actually asks Speakable to mark

Google's Speakable guide wants concise headlines or summaries, about 20 to 30 seconds of content per marked section, roughly two to three sentences. It tells publishers not to mark datelines, photo captions, or source attributions that sound confusing when read aloud. The locators are `cssSelector` or `xPath`, not both. None of that describes a drain-cleaning offer, a financing FAQ, or a "book the visit" button.

| Surface | What Speakable is documented to do | What a service page needs instead |
| --- | --- | --- |
| Google Assistant news on eligible Home speakers | Read up to three English news articles aloud | Nothing. A service page is not that news answer |
| Google AI Overviews and AI Mode | No Speakable requirement in Google's generative AI guide | Indexed page, snippet eligibility, include switch, visible answer |
| ChatGPT typed or spoken recommendations | No Speakable API in OpenAI's public docs I use | Named business, public proof, extractable service page |
| Local "who should I call" queries | Speakable does not name a contractor | LocalBusiness or Organization, NAP, service area, visible offer |

The older structured-data explainer on this site called Speakable an emerging AI signal and a low-cost forward-looking add-on for AI visibility pages. Google's September 8, 2026 docs still scope it to Assistant news. I would not spend a sprint marking CSS selectors on a service template and calling that voice search.

### Why Speakable stayed in beta instead of becoming a service-page default

Google announced Speakable years ago and, as of the September 8, 2026 docs, still hopes to launch in other countries and languages once enough publishers have implemented it. Eight-plus years of beta, U.S. English Home devices, and a news-query job is enough evidence for me. A shop in Traverse City does not get cited in ChatGPT because a plugin added `speakable` to the homepage summary.

If a news publisher is actually in the documented scope, Speakable can stay as optional news hygiene. If the URL sells a service, I take Speakable off the template and spend that hour on the visible lead, the business name, and the FAQ a buyer already asks.

I do keep one writing habit from Google's Speakable length note, and I keep it as a writing habit only. A two-to-three sentence lead is easier for a person to read and easier for a spoken answer to steal. That habit does not require `speakable` markup. The lead still has to name the job and the business. A short paragraph with no name is just a short paragraph.

### Speakable leftovers I still find on service templates

The leftover usually comes from a blog plugin that stamps `speakable` on every post and every page. The homepage summary gets marked. The service page summary gets marked. Nobody on the crew knows the selectors exist. I turn the stamp off for pages that are not news, then I rewrite the visible lead so the first two sentences can stand without a speaker feature that was never aimed at that URL.

## Service pages ship Organization, visible Q&A, and the offer in HTML

A service page in late 2026 should name the business, state the offer, show the real steps, and answer the questions buyers already ask, all in the HTML a person can read. Organization or LocalBusiness markup can label that business. FAQPage can label a visible FAQ. Neither type replaces the sentences on the page, and neither one is a special AI Overview key.

[Google's Organization guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/organization), says adding Organization structured data to the home page can help Google understand administrative details and disambiguate the organization in search results. There are no required properties. Google recommends adding as many properties as are relevant. I put the full Organization node on the home page, or on the one page that describes the company, and I point service pages at that same business instead of inventing a new company on every URL.

[Google's LocalBusiness guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/local-business), is the local counterpart. When people search for a type of business, they may see a knowledge panel or a carousel. LocalBusiness markup can tell Google about hours, departments, and related details. A service-area shop still needs the name, phone, and area to match the visible page and the Google Business Profile.

### The three replacements I actually ship

The notes for this spoke are narrow on purpose. I am not rebuilding the parent catalog. On a service page I ship three things:

1. **Visible steps** when the job has a real sequence, as covered above.
2. **A visible FAQ** with the questions buyers ask before they call, answered in plain sentences.
3. **Organization or LocalBusiness** that matches the name, phone, and area on the page.

FAQ rich results stopped showing in Google Search on May 7, 2026. I still put the questions on the page, because a buyer and an extractor both need the answers in HTML. If FAQPage stays in the template, every question and answer in the markup has to appear on the page. Hidden FAQ markup is the same guideline miss as hidden HowTo steps.

| Job on the service page | Visible HTML | Markup that can label it | Retired or out of scope |
| --- | --- | --- | --- |
| Who does the work | Business name, phone, area | Organization or LocalBusiness | A second company node from a plugin |
| What the visit looks like | Numbered steps | None required | HowTo rich-result markup |
| What buyers ask before they call | FAQ headings and answers | FAQPage only if it matches the visible FAQ | FAQ rich-result expectations after May 2026 |
| Spoken news readout | Not a service-page job | Speakable only for in-scope news | Speakable on a contractor or studio offer |

### Organization on the home page, service facts on the service URL

Google recommends Organization on the home page. A service page can still carry a `Service` or a pointer at the same Organization `@id`, as long as the visible page is about that service. I do not reprint a full conflicting Organization block on every service URL. Split identifiers are a different repair, and they live on the duplicate `@id` spoke. Here the rule is simpler: one business, one name, one phone, and a service page that says what that business will do at the address or in the area.

A short Organization example, using the stand-in host, looks like this:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Example Heating",
  "url": "https://example.com",
  "telephone": "+1-231-555-0148",
  "areaServed": "Grand Traverse County"
}
```

The phone and the county in that block have to match the footer and the service page. If the footer says a different number, the markup is not the fix. The live facts are the fix.

A visible FAQ on a service page can be as plain as the questions the office already answers on the phone:

- Do you work in my city?
- Do you quote before you start?
- What happens if the unit cannot be repaired?
- Do you haul the old unit away?
- How soon can someone come out?

Each answer is two or three sentences in the words the office uses. If I keep FAQPage, those same questions and answers appear in the markup. I do not add extra questions in JSON-LD that a caller never sees.

### Service schema without rebuilding the catalog

A service URL can point at the company and describe the offer without becoming a second homepage. I keep the company facts on the Organization or LocalBusiness node. I keep the job facts in the visible copy: what the visit includes, what it does not include, and how a person books it. If a `Service` node is already honest and matches the page, I leave it. I do not add HowTo or Speakable beside it to make the graph look busier.

## Product schema belongs on catalog pages, not on a service offer

Product schema helps machines read a catalog item's name, offer, and availability when that markup matches a real product page. It does not belong on a service URL that sells a visit, a diagnosis, or a project. A furnace tune-up is not a SKU, and labeling the company as a product is a documented structured-data issue.

[Google's product structured data introduction, last updated December 10, 2025](https://developers.google.com/search/docs/appearance/structured-data/product), says product pages can show price, availability, review ratings, shipping, and related details in richer Search appearances. It splits the work into product snippets, for pages where people cannot buy the item directly, and merchant listings, for pages where customers can purchase from you. [Google's merchant listing guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing), says only pages where a shopper can purchase a product are eligible for merchant listing experiences.

[Google's Search Console manual actions help](https://support.google.com/webmasters/answer/9044175?hl=en) lists "Company marked as product" and "Non-product labeled as product" as structured data issues. That is the service-page trap. An agency pastes Product markup onto "Emergency drain cleaning" because a checklist said Product helps AI shopping. The page is not a product. The markup is the wrong type.

I keep the catalog work on the catalog. The longer Product implementation lives in [product schema for AI catalogs](/blog/product-schema-for-ai-making-your-catalog-machine-readable). This spoke only draws the line: ecommerce pages can carry Product and Offer, and service pages should not borrow that type to look technical.

| URL type | Honest type | Product markup |
| --- | --- | --- |
| Single SKU a shopper can buy | Product + Offer | Yes, matching visible price and availability |
| Editorial review of one product | Product snippet rules | Yes, if the page is actually that review |
| HVAC repair service page | Service facts, Organization or LocalBusiness | No |
| Agency retainer page | Organization and the offer in HTML | No |
| Category page listing many products | List of products, each marked as its own item if marked at all | Not one Product blob for the whole category |

Google's generative AI guide also says Merchant Center feeds and Google Business Profiles can help products and local businesses show up in AI responses and other Search results. A service business should spend that hour on the Business Profile and the service page. A store should keep the feed and the Product page aligned. Mixing those jobs is how a service site ends up with Product JSON-LD and no product.

### Ecommerce still needs the company named

Product markup on a SKU does not name the store by itself in a way I trust. I still want one Organization or OnlineStore node for the merchant, then Product on the product URLs. If a store also sells installation as a service, the installation URL stays a service page. The water heater SKU can be a Product. The "we install it Tuesday" page cannot.

Merchant Center is the other half of a real catalog. Google's product introduction says a feed and on-page Product markup can work together, and some Search experiences combine the two. A service business with no SKUs does not need a Merchant Center feed to look serious. It needs a Business Profile, a matching service page, and a phone that rings. I would rather fix those three than paste Product JSON-LD onto a page that cannot be purchased.

| Business model | Catalog surface | Service surface |
| --- | --- | --- |
| Parts store | Product pages and a Merchant Center feed | Skip Product on the About and contact pages |
| Store plus installation | Product on the SKU, service facts on the install URL | Install page stays a service page |
| Trade shop, no SKUs | No Product markup | LocalBusiness, visible offer, visible FAQ |
| Studio or consultant | No Product markup | Organization, offer, proof, visible FAQ |

## The Search generative AI control can hide a page even when schema is valid

The Search generative AI control in Search Console can exclude a site from AI Overviews, AI Mode, and generative AI features in Discover even when every schema block on the page is valid. Include is the default. Exclude stops links and grounding from that site in those features. Schema does not override that switch.

[Google's Search generative AI control help](https://support.google.com/webmasters/answer/16908024?hl=en) says the control rolled out to all websites worldwide as of August 31, 2026. Owners manage it under Settings, then Search generative AI. Include lets the site's links and content appear in those features and help ground the responses. Exclude prevents the site from being visible there, including links and grounding, and the site will not receive traffic or impressions from those features.

[Google's generative AI optimization guide, last updated December 2, 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), says a page must be indexed and eligible to show with a snippet, and the site must be included in Search generative AI features, to be eligible for display. A perfect Organization block on an excluded property does not put the service page back into an AI Overview. I check the switch before I add another type.

| Control | What it changes | What it does not change |
| --- | --- | --- |
| Search generative AI: Include | Site can appear in AI Overviews, AI Mode, and Discover generative features | Ranking in classic web results by itself |
| Search generative AI: Exclude | Links and content stay out of those generative features | Google-Extended training limits, Merchant Center, or Ads choices |
| Google-Extended in robots.txt | Training and non-Search grounding for covered Google generative products | Inclusion in Search, including AI Overviews |
| Valid HowTo or Speakable leftover | Nothing useful on a service page | The include or exclude choice |

Google also says exclusion generally takes a few days, with content excluded within 1 to 2 days after the control goes live, and some URLs lagging because of caching. I do not treat a missing Overview the morning after a schema edit as proof the markup failed. I check index, snippet, include, and then the visible page.

This section is only the switch. I am not grading whether schema raises Overview odds. That odds question is a different spoke. Here the practical point is narrower: if the property is excluded, HowTo, Speakable, FAQPage, and Organization cannot buy the citation back.

### nosnippet and noindex sit beside the switch

A page can also fail the snippet requirement without touching the Search generative AI control. `noindex` keeps the page out of Search. `nosnippet` limits what Search can show. Google's generative AI guide ties generative eligibility to being indexed and snippet-eligible. I read those robots rules on the service URL before I blame a missing HowTo block.

Child properties can inherit the parent control. Google's help page says a URL-prefix property follows the closest parent that stopped inheriting, and a property with no such parent follows the top-level domain. I check the property that actually owns the service URL. A shop can think the domain is included while a child property is excluded, or the reverse. Schema on the page does not show that setting. Search Console does.

| What I open | What a pass looks like | What I do if it fails |
| --- | --- | --- |
| Settings, Search generative AI | Include, or Inherit from a parent that is Include | Switch to Include if the owner wants those features |
| URL Inspection on the service URL | Indexed, snippet allowed | Fix noindex, nosnippet, or the crawl block first |
| Generative AI performance report | Impressions can appear after the site is included | Do not add HowTo because the report is empty for a day |

## A late-2026 service-page checklist before you add another type

Before anyone adds another schema type to a service page, I walk a short checklist against the live HTML. The page has to name the business, state the offer, show the real steps if there is a sequence, and answer the questions buyers ask. Markup comes after that, and only for types that still have a job.

I use this sitting on a live service URL, not on a staging mockup. View Source and the rendered page both have to tell the same story. A plugin preview is not the live page.

1. Confirm the URL returns 200 and the offer is in the HTML, not only in a script or a tab that never opens.
2. Confirm the business name, phone, and service area match the footer, the contact block, and the Google Business Profile.
3. Remove HowTo JSON-LD from the service template, and put any real sequence into visible numbered steps.
4. Remove Speakable from the service template unless the URL is English news in Google's documented Speakable scope.
5. Keep Product markup on product URLs only. Take it off service offers.
6. If a FAQ stays on the page, keep the questions and answers visible. If FAQPage stays in the template, match it to that visible FAQ.
7. Keep one Organization or LocalBusiness identity for the company, with facts that match the page.
8. Open Search Console, check that the property is included in Search generative AI features, and confirm the page is indexed and snippet-eligible.
9. Read the [stale structured-data explainer](/blog/how-structured-data-helps-ai-understand-and-cite-your-business) only as history. Do not follow its HowTo or Speakable rows.
10. Leave the parent [schema and entity SEO pillar](/blog/schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility) as the catalog. Do not rebuild that catalog on the service page.

| Check | Pass | Fail |
| --- | --- | --- |
| Offer in HTML | A buyer can read what you do and where | Slogan only, offer trapped in an image or a closed tab |
| HowTo leftover | No HowTo block, steps visible if needed | Hidden HowTo steps, or HowTo on a page with no procedure |
| Speakable leftover | Absent on the service URL | CSS selectors marking a marketing paragraph |
| Product leftover | Absent unless the URL is a real product | "Company marked as product" pattern |
| FAQ | Visible questions and answers | FAQ JSON-LD with no matching HTML |
| Identity | One name, one phone, one area | Markup phone disagrees with the footer |
| Generative include | Search Console shows Include, or Inherit from Include | Exclude, or nobody has opened the setting |
| Index and snippet | URL Inspection shows indexed, snippet allowed | noindex, nosnippet, or a blocked crawl |

If the first four rows fail, I do not add Speakable, HowTo, or Product to "catch up." I fix the live page. Extra types on a confused service URL give machines more ways to quote the wrong thing.

### What I leave for the next sitting

After this checklist, the next sitting might be NAP consistency, a Product feed, or a duplicate Organization `@id`. Those are real jobs. They are not solved by putting HowTo back on the service page. I keep this spoke closed on the deprecation cleanup so the service URL can tell one story.

A twenty-minute sitting is enough for one service URL. I spend five minutes on the first screen and the phone number. I spend five minutes in View Source looking for HowTo, Speakable, and Product. I spend five minutes in Search Console on index, snippet, and the generative include switch. I spend the last five minutes putting any real steps and FAQ answers into the HTML if they were only living in markup. That sitting beats another schema type.

| Minute block | What I check | What I change if it fails |
| --- | --- | --- |
| 0 to 5 | First screen names the job, the area, and the next step | Rewrite the lead in the office's words |
| 5 to 10 | Source has no HowTo, Speakable, or Product on a service URL | Turn the leftover emitters off |
| 10 to 15 | Search Console shows indexed, snippet allowed, included | Fix the switch or the robots rule |
| 15 to 20 | Steps and FAQ answers are visible if the page claims them | Move the copy into the HTML |

## Frequently Asked Questions

### How does structured data help AI understand my website?

**Structured data labels the people, businesses, products, and questions on a page so machines can read those facts without guessing from layout alone.** [Google's generative AI guide, last updated December 2, 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), still says structured data isn't required for generative AI search and that there's no special schema.org markup you need to add. I still use honest Organization, LocalBusiness, and Product markup where the page supports those types, because the labels help ordinary Search understand the page. A retired HowTo block does not do that job on a service URL.

### Does product schema markup help with AI visibility?

**Product schema helps when a real product page publishes a matching name, offer, and availability that machines can read.** [Google's merchant listing guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing), limits merchant listing experiences to pages where a shopper can purchase the product. A service page that borrows Product markup is the wrong type, and Search Console lists non-product pages labeled as products as a structured data issue. Catalog implementation stays on the Product spoke. Service pages keep the offer in HTML and the business in Organization or LocalBusiness.

### Does FAQ schema still matter for AI visibility in 2026?

**Visible FAQ answers still matter, and FAQ rich results no longer appear in Google Search after May 7, 2026.** [Google's June 15, 2026 changelog](https://developers.google.com/search/updates) removed the FAQ rich result documentation because the feature is no longer shown. I still write the questions and answers on the service page, because buyers and extractors read the HTML. If FAQPage markup stays, it has to match that visible FAQ. I do not keep FAQ markup as a SERP accordion play.

### What is LocalBusiness schema and how does it help AI recommend me locally?

**LocalBusiness schema is the structured data Google documents for a local business, including hours, address details, and related facts that can support a knowledge panel or a local carousel.** [Google's LocalBusiness guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/local-business), is the implementation page. Local recommendation still depends on a matching name, phone, and area on the site and on the Google Business Profile. HowTo and Speakable do not replace that local identity.

### What is the difference between on-page structured data and entity authority?

**On-page structured data is the JSON-LD on your own URLs, and entity authority is the wider agreement that your site, profiles, and citations all name the same real business.** A clean Organization block is the on-page half. Reviews, consistent NAP, and third-party mentions are the off-page half. HowTo leftover on a service page does not build that authority. A mismatched phone number in markup can actually weaken it, because the labeled record disagrees with the page.

### What does a structured data manual action do to my rankings?

**A structured data manual action removes rich-result eligibility, and Google's structured data guidelines say it doesn't affect how the page ranks in Google web search.** [Google's general structured data guidelines, last updated July 10, 2026](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), state that directly. Other manual actions in Search Console can rank pages lower or omit them, which is a different report line. Hidden or mismatched HowTo and FAQ markup is still a guideline risk even after those rich results ended, because the guidelines still forbid markup that is invisible or misleading.

### Should I keep structured data if it does not raise AI Overview odds?

**Yes, keep honest structured data that matches the page and still has a Search job, and drop types that no longer have a job.** Google says structured data isn't required for generative AI search, and it still recommends structured data as part of ordinary SEO for rich result eligibility. Organization, LocalBusiness, and Product can still serve that ordinary job. HowTo no longer has a rich result, and Speakable still has a narrow news-speaker job that a service page does not have.

### What NAP schema should local businesses use for AI visibility?

**Local businesses should put the same name, address or service area, and phone in LocalBusiness or Organization markup that the visible site and Google Business Profile already use.** Google's LocalBusiness guide asks for as many relevant properties as you can support, including address details for a place customers visit. A service-area shop that does not publish a street address should not invent one in JSON-LD. The markup has to match the live NAP. A second phone number in schema is a citation problem, not a visibility upgrade.

### What schema types are most important for AI search in 2026?

**For a service business in 2026, the useful types are Organization or LocalBusiness for identity, honest page-level facts for the offer, and FAQPage only when a real visible FAQ is on the page.** Product and Offer belong on catalog URLs. HowTo is deprecated as a Google rich result, and Speakable stays in the news-speaker lane. The full type catalog lives on the schema and entity SEO pillar, and this spoke only replaces the two leftovers that service pages should stop shipping.

## Get the weekly note on service-page markup

I send one email a week with one cleanup from the work I actually run: a retired schema type still printing on a service template, a Speakable selector on a page that will never be news, or a Search Console switch that kept a valid page out of AI Overviews. No recycled news roundups.

You can join the list on the [contact page](/contact), and every new post also publishes to the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next service-page cleanup in your inbox, sign up on that page.
