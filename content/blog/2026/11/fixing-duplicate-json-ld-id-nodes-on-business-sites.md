---
title: "Fixing Duplicate JSON-LD @id Nodes That Split Your Brand Entity in Search"
slug: "fixing-duplicate-json-ld-id-nodes-on-business-sites"
date: "2026-11-06"
lastModified: "2026-11-06"
author: "William Spurlock"
readingTime: 22
categories:
  - "AI Visibility"
tags:
  - "JSON-LD"
  - "duplicate @id nodes"
  - "Organization schema"
  - "entity SEO"
  - "structured data"
  - "AI visibility"
  - "plugin schema graphs"
featured: false
draft: false
excerpt: "Duplicate JSON-LD @id nodes split one brand into two search records. I repair plugin graphs, staging leftovers, and split Organization nodes on a live site."
coverImage: "/images/blog/fixing-duplicate-json-ld-id-nodes-on-business-sites.png"
coverImageAlt: "A whole brass seal and a cracked duplicate seal joined by thin gold filaments on a dark slate desk."
seoTitle: "Fix Duplicate JSON-LD @id Nodes | William Spurlock"
seoDescription: "Duplicate JSON-LD @id nodes split one brand into two search records. Repair plugin graphs, staging leftovers, and split Organization nodes on a live site."
seoKeywords:
  - "duplicate JSON-LD @id nodes"
  - "fix duplicate Organization schema"
  - "JSON-LD @id repair"
  - "plugin double schema graphs"
  - "staging @id leftovers"
  - "split brand entity search"
  - "one Organization @id"
aioTargetQueries:
  - "How do duplicate JSON-LD @id nodes split your brand entity in Google and AI search?"
  - "How do I find duplicate JSON-LD @id nodes on a live business site?"
  - "What happens when two plugins emit Organization schema with different @id values?"
  - "Do leftover staging @id values keep an old host in the brand identity?"
  - "Should every page invent its own Organization @id?"
  - "How do I repair a split Organization node without adding more schema types?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "JSON-LD"
  - "schema.org"
  - "Google Search Central"
  - "Google Rich Results Test"
  - "Organization"
  - "LocalBusiness"
  - "ChatGPT"
  - "Google AI Overviews"
serviceTrack: "ai-visibility"
---
# Fixing Duplicate JSON-LD @id Nodes That Split Your Brand Entity in Search

Duplicate JSON-LD `@id` nodes split your brand entity in Google and AI search because each identifier names a different node, even when both nodes print the same company name. The repair is one stable `@id` for the business, then every other mention points at that same identifier.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I run the studio as a solo operator, so the person who designs the graph is the person who answers when a plugin ships a second company record. The receipts behind this work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients.

The type catalog and the broader entity job live in [schema, structured data, and entity SEO as the technical core of AI visibility](/blog/schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility). This spoke stays on the repair: plugin double graphs, leftover staging `@id` values, and Organization nodes that split across pages. If you need the eight-row mismatch sheet after the graph is clean, that sitting is [the entity SEO audit](/blog/how-do-i-do-an-entity-seo-audit-for-my-website). The examples below use `example.com`. That host is a stand-in, not a client.

Most owners find this split after a redesign, a plugin swap, or a host move. The visible site looks finished. The JSON-LD still names two companies. That is the ticket this page is for.

## How do duplicate JSON-LD @id nodes split your brand entity in Google and AI search?

**They split the brand because JSON-LD treats each `@id` as a unique node identifier, so two identifiers for one company become two records even when the printed name matches.** Google uses structured data to gather information about the companies on a page. A split graph works against that job.

[JSON-LD 1.1 from the W3C](https://www.w3.org/TR/json-ld11/#node-identifiers) says `@id` uniquely identifies node objects in the document. A node reference is an object that contains only `@id`, and that object points at a node described elsewhere. [schema.org's data model](https://schema.org/docs/datamodel.html) says the same identifier job in JSON-LD is `@id`, the same way Microdata uses `itemid`.

[Google's Organization structured data guide, last updated 8 September 2026](https://developers.google.com/search/docs/appearance/structured-data/organization), says adding Organization markup to the home page can help Google understand administrative details and disambiguate the organization in search results. Disambiguation needs one company. Two `@id` values for that company hand Google two candidates.

[Google's introduction to structured data, last updated 10 December 2025](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), says Google uses structured data to understand page content and to gather information about the people, books, or companies in the markup. ChatGPT, Perplexity, and Google AI Overviews are doing a related job when they assemble an answer. They look for one business they can name. A second identifier makes that naming harder.

| What the live HTML shows | What a consumer is allowed to assume | What the owner sees later |
| --- | --- | --- |
| One Organization node, one `@id`, full facts | One company | One name, one logo, one set of profiles |
| Two Organization nodes, same `@id` | One company, properties merged onto that identifier | Usually still one company, with a messy test display |
| Two Organization nodes, two different `@id` values | Two companies until something else proves they match | Split citations, mixed logos, mixed phone numbers |
| Two Organization nodes, no `@id` on either | Two anonymous company blobs | Guesswork, and the guess often lands on a directory |

Same name is not the same node. JSON-LD identity lives on the identifier. The name is a property hanging off that identifier.

### Why a matching name does not glue the nodes

A shop owner reads "Northline HVAC" twice and sees one company. A JSON-LD consumer reads `https://example.com/#organization` and `https://example.com/#org` and sees two nodes. The names can match. The phones can match. The identifiers still say these are two things.

Google can sometimes infer that two nameless blobs describe one business. That inference is not a published merge rule I can put on a repair ticket. The documented path is cleaner: one identifier, reused.

### What "split" looks like on a real answer

The split shows up as mixed facts, not as a red error badge. One answer names the legal LLC. The next answer names the DBA from the second plugin. One citation uses the live domain. The next citation still carries the staging host from an old `@id`. The owner thinks the brand is inconsistent on the web. Often the brand is consistent in the visible footer, and the JSON-LD is the surface that split.

## Plugin double graphs put two companies on one homepage

A homepage can carry two complete Organization graphs because two tools both believe they own schema. The theme ships a company block. The SEO plugin ships another. A tag manager container ships a third. Each tool is doing its job in isolation. Together they publish two or three identifiers for one shop.

[Google's structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) notes that a CMS such as WordPress, Wix, or Shopify may need a plugin or a settings page to add markup. That is normal. The failure starts when a second plugin, a leftover theme snippet, and a tag manager tag all stay switched on after the first one already emitted Organization.

[Google's Organization guide](https://developers.google.com/search/docs/appearance/structured-data/organization) recommends placing Organization information on the home page, or on a single page that describes the organization, and says you do not need to include it on every page of the site. A plugin that reprints a full Organization node on every URL is already louder than that recommendation. A second plugin doing the same thing doubles the noise.

| Source on the homepage | Typical `@id` it invents | What to do with it |
| --- | --- | --- |
| Theme header snippet | `https://example.com/#business` | Keep it only if this is the canonical identifier already referenced sitewide |
| SEO plugin | `https://example.com/#organization` | Usually the keeper, because articles and `WebSite` already point here |
| Second schema plugin | `https://example.com/#org` or a vendor host | Turn the emitter off, or reduce it to a pointer |
| Tag manager Custom HTML | Whatever was pasted last year | Remove the tag if the page already has Organization in the HTML |
| Page builder widget | A fresh `@id` per widget instance | Delete the widget output |

I pick the identifier that other nodes already reference. If blog posts set `publisher` to `https://example.com/#organization`, that string is the keeper. The other emitters either stop, or they emit `{ "@id": "https://example.com/#organization" }` and nothing else.

### Two plugins, two identifiers, one company

This is the most common split I find on brochure sites. Plugin A writes Organization with `@id` `https://example.com/#organization`. Plugin B writes Organization with `@id` `https://example.com/#schema/organization` or with a vendor IRI on another host. Both blocks can pass a syntax check. The Rich Results Test can still look busy and green enough that nobody opens View Source.

The repair is not "add more properties to both." The repair is one full node and one pointer, or one full node and silence from the second tool.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example Company",
      "url": "https://example.com/",
      "logo": "https://example.com/logo.png"
    },
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "url": "https://example.com/",
      "name": "Example Company",
      "publisher": { "@id": "https://example.com/#organization" }
    }
  ]
}
```

That graph has one company. `publisher` points at the company instead of reprinting the company.

### Theme plus plugin on the same template

Older themes still print a hard-coded Organization script in `header.php` or in a sitewide layout file. The owner later installs a plugin and fills in the same facts. Now the homepage has the theme's `@id` and the plugin's `@id`. Updating the plugin does not touch the theme snippet. Updating the theme does not touch the plugin.

I read the rendered homepage HTML and search for `application/ld+json`. If I see Organization twice, I find which file or plugin owns each script. Then I turn one of them off. Leaving both "for safety" is how the split survives the next update.

### Tag manager as a third graph

[Google's guide to generating structured data with JavaScript, last updated 10 December 2025](https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript), documents Google Tag Manager as a common way to add JSON-LD. The same page warns that duplicating the facts in the tag, instead of reading them from the page, raises the chance of a mismatch. A tag that also invents a new `@id` adds a third company record after the page has already loaded.

Google Search can process structured data that is in the DOM when it renders the page. That is why a tag manager graph still counts. If the HTML already has Organization, the tag should not emit a second Organization with a second identifier.

I treat a tag manager graph as live markup, not as a draft. If the container is published, the rendered homepage is the page Google can see. Turning the plugin off and leaving the old tag on is how a "fixed" site still ships two companies.

## Staging leftovers keep the old host in the identity

A staging leftover is an `@id`, `url`, or `logo` that still names the preview host after the site has launched. The visible homepage says `https://example.com`. The JSON-LD still says `https://staging.example.com/#organization` or `http://localhost:3000/#organization`. Search now has a company whose identifier lives on a host customers never visit.

This happens on launches, redesigns, and host moves. Someone copies the staging graph into production and updates the visible phone number, then forgets the identifier. Plugins that stamp `@id` from the current host can also freeze the staging host if the site URL setting never got flipped.

A redirect from the staging host to the live host does not rewrite the identifier. People land on the live page. Machines still read `https://staging.example.com/#organization` in the JSON-LD. I change the string. I do not wait for the redirect to clean it up.

The same leftover shows up in `logo` and in `image` URLs. A logo that 404s on the staging host is a broken file and a split identity at the same time. After launch I search the rendered HTML for the old host before I ask anyone to recrawl.

| Field | Live value that belongs | Staging leftover that splits the brand |
| --- | --- | --- |
| `@id` | `https://example.com/#organization` | `https://staging.example.com/#organization` |
| `url` | `https://example.com/` | `https://staging.example.com/` |
| `logo` | `https://example.com/logo.png` | `https://staging.example.com/logo.png` |
| `WebSite.url` | `https://example.com/` | `http://example.com/` on an HTTPS site |
| `sameAs` | Profiles on other websites | The staging homepage pasted in as if it were a profile |

[Google's Organization guide](https://developers.google.com/search/docs/appearance/structured-data/organization) says `url` is the URL of the organization's website, and that this helps Google uniquely identify the organization. A staging `url` identifies the wrong website. Pair that with a staging `@id` and the live brand is no longer the node the markup names.

### www, HTTPS, and the leftover host

A host mismatch is a quieter leftover. The canonical site is `https://example.com`. The `@id` still uses `https://www.example.com/#organization`. Those are two strings. If some pages emit the bare host and other pages emit `www`, the graph has two identifiers for one company.

I pick the host the live site actually serves as canonical, including HTTPS, and I use that host in every `@id`. Then I search the rendered HTML for the old host. One leftover on a blog template is enough to keep the split alive.

### Preview URLs that leaked into sameAs

`sameAs` is for a page on another website that identifies the organization, such as a social or review profile. A staging URL is not that. Neither is a second copy of the live homepage. If a launch checklist pasted the preview URL into `sameAs` "so Google can find the old site," that line comes out. The live site belongs on `url`. The identifier belongs on the live host.

## Split Organization nodes across pages of the same site

A site can keep one company name in the footer and still split the Organization node across templates. The homepage uses `#organization`. The About page uses `#org`. A location page reprints a full Organization with `#business`. Blog posts set `publisher` to whichever string that template happened to copy. Each page looks locally tidy. The site as a whole names three companies.

[Google's Organization guide](https://developers.google.com/search/docs/appearance/structured-data/organization) says you do not need Organization markup on every page. When other pages do mention the company, they should mention the same company. The cheap way to do that is a pointer: `{ "@id": "https://example.com/#organization" }`.

| Page | Broken pattern | Repaired pattern |
| --- | --- | --- |
| Home | Full Organization `@id` `#organization` | Full Organization `@id` `#organization` |
| About | Full Organization `@id` `#org` | Pointer to `#organization`, or the same full node with the same `@id` |
| Service page | Nested Organization with no `@id` | `provider` or `publisher` points at `#organization` |
| Blog post | `publisher` reprints name and logo | `publisher` is `{ "@id": "https://example.com/#organization" }` |
| Location page | Second Organization for the same shop | `LocalBusiness` with its own location `@id`, `parentOrganization` points at `#organization` |

A second `@id` is correct when the thing is actually a second entity. Two real stores are two locations. Each location gets its own `LocalBusiness` identifier. The corporate Organization stays one node. The bug is two identifiers for the same store, or a location page that invents a second corporate Organization.

### About page invents a second company

About pages often carry a hand-written graph from a redesign. The homepage plugin uses `#organization`. The About page designer used `#company` because that felt clearer. Both pages describe the same LLC. I change the About `@id` to the homepage `@id`. If About does not need a full reprint, I leave a pointer and keep the visible About copy as the human version of the same facts.

### Blog publisher nodes that reprint the brand

A blog template that nests a full Organization inside every `BlogPosting` is not automatically a split, as long as the nested node uses the same `@id` as the homepage. It becomes a split when the blog `@id` drifts, or when the nested node has no `@id` at all and a different logo URL. I prefer the pointer. The homepage holds the full company node. The post points at it.

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://example.com/blog/example-post/#article",
  "headline": "Example post",
  "publisher": { "@id": "https://example.com/#organization" },
  "author": { "@id": "https://example.com/#person" }
}
```

The article has its own identifier. The publisher does not invent a second company.

### Person nodes split the same way

Founders get split too. The About page uses `#person`. The blog uses `#author`. The homepage uses `#founder`. Three identifiers, one human. I pick one Person `@id`, usually on the About page or the homepage graph, and every byline points at it. The Organization `founder` field points at that same Person `@id`.

## How do I find duplicate JSON-LD @id nodes on a live business site?

**Open the rendered homepage, About page, one service page, and one blog post, then list every Organization `@id` you find. More than one identifier for the same company is the split.** A green Rich Results Test does not finish that list, because the test can show valid items that still name two companies.

I do this on the live URL, not on a pasted snippet. [Google's JavaScript structured data guide](https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript) says to test with the URL input, and that Google Search can process structured data in the DOM when it renders the page. A tag that injects a second graph after load will not show up if you only paste the raw HTML from a file.

The find pass is short:

1. Open the live homepage and view the rendered HTML.
2. Search for `application/ld+json`.
3. Write down every `@type` of Organization or LocalBusiness and every `@id` next to it.
4. Repeat on About, one money page, and one article.
5. Search the same HTML for `staging`, `localhost`, `www`, and `http://`.
6. Count emitters: theme, plugin, second plugin, tag manager, page builder.

| Check | Pass | Fail |
| --- | --- | --- |
| Organization `@id` count for one company | One identifier across the sampled pages | Two or more identifiers for the same company |
| Host inside `@id` and `url` | Live canonical HTTPS host | Staging, localhost, HTTP, or mixed www |
| Full Organization reprints | One full node, other pages point | Every template reprints a full node with a new `@id` |
| Emitter count | One owner of the company graph | Theme plus plugin, or plugin plus tag |
| Person `@id` for the founder | One identifier | About, blog, and homepage each invent one |

If you want the longer sitting that also compares visible NAP to the markup, use [the entity SEO audit](/blog/how-do-i-do-an-entity-seo-audit-for-my-website). This find pass only answers whether the identifiers already split the company.

### View Source versus the rendered page

View Source shows what the server sent. The rendered page shows what a browser, and Google's renderer, actually have after scripts run. A plugin graph in the original HTML plus a tag manager graph after load is a duplicate that View Source can miss. I check both when a tag manager container is on the site.

### Search Console and the Rich Results Test

The Rich Results Test is useful for syntax and for eligible rich result types. It is not a unique-identity checker. [Google's general structured data guidelines, last updated 10 July 2026](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), say Google does not guarantee that structured data will show up even when the Rich Results Test is correct. Those guidelines also say multiple items on a page are fine when they are different kinds of things, and that `@id` is how you link related items. Two Organization items for one company are not the "recipe plus video" case those guidelines describe.

URL Inspection is the follow-up after you repair. I want the live URL, the rendered HTML, and one Organization `@id`. Then I can ask Google to recrawl.

## One canonical @id, then every other mention points at it

The repair rule is one canonical `@id` per real entity. The company gets one. Each real location gets one. The founder gets one. Every other mention of those entities uses a node reference, which JSON-LD defines as an object that contains only `@id`.

I write the canonical company identifier as the live homepage host plus a stable fragment, for example `https://example.com/#organization`. The fragment can be `#organization` or `#business`. The string just has to stay the same everywhere. Changing the fragment later is a second migration, so I pick the identifier other nodes already use and I keep it.

[Google's general structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) show `@id` as the way to connect related items on a page, using a recipe and a video as the example. The same identifier habit is what keeps a company, a website, and an article from drifting apart.

### Pick the identifier already in use

I count references before I invent a prettier fragment. If 40 blog posts already set `publisher` to `#organization`, that is the canonical string. If the homepage plugin uses `#organization` and a new custom graph uses `#company`, the custom graph changes. The 40 posts do not.

When two identifiers are both widely used, I keep the one on the homepage Organization node, then I update the smaller set of templates. After that I search the rendered HTML again. A leftover `#company` on the contact template is still a split.

### Reduce the extra node to a pointer

If a second tool cannot be turned off cleanly, I reduce its Organization output to a pointer at the canonical `@id`. A pointer does not reprint `name`, `logo`, or `url`. Those facts live on the full node.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example Company",
      "url": "https://example.com/",
      "logo": "https://example.com/logo.png",
      "sameAs": [
        "https://www.linkedin.com/company/example-company"
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://example.com/about/#webpage",
      "url": "https://example.com/about/",
      "name": "About Example Company",
      "about": { "@id": "https://example.com/#organization" }
    }
  ]
}
```

The About page is about the company. It does not mint a second company.

### Keep real locations as real locations

[Google's LocalBusiness structured data guide, last updated 8 September 2026](https://developers.google.com/search/docs/appearance/structured-data/local-business), is the place for a restaurant, store, or other local business. A two-door brand still has one Organization and two location nodes. Location A is not a duplicate of Location B. Location A with two `@id` values is a duplicate.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example Company",
      "url": "https://example.com/"
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/locations/north/#location",
      "name": "Example Company North",
      "parentOrganization": { "@id": "https://example.com/#organization" }
    }
  ]
}
```

`parentOrganization` points at the one company. The location keeps its own identifier because it is a different place.

## Repair the live graph without adding more schema types

The repair is subtraction and alignment. I turn off extra emitters, I rewrite leftover hosts, and I point every remaining mention at one `@id`. I do not add a new schema type to paper over a split. More types on a split graph give search more places to get confused.

This spoke does not rebuild the type catalog. That catalog stays on the [schema and entity SEO pillar](/blog/schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility). If a page has a real visible FAQ and you want the markup rules for that FAQ, those live in [FAQ schema and AEO for AI citation](/blog/faq-schema-and-aeo-the-highest-l%65verage-move-for-ai-citation). Neither of those jobs fixes two Organization identifiers.

| Repair step | What changes on the live site | What stays untouched |
| --- | --- | --- |
| Name the keeper `@id` | One string written down | Visible brand name, unless the name itself is wrong |
| Turn off extra emitters | Theme snippet, second plugin, or tag stops printing Organization | The one remaining full company node |
| Rewrite staging hosts | `@id`, `url`, and `logo` use the live HTTPS host | Page copy that already shows the live host |
| Point child nodes | `publisher`, `about`, `provider`, `parentOrganization` use the keeper | Article headlines and service descriptions |
| Recheck rendered HTML | One Organization `@id` on the sampled pages | Unrelated rich result types that were already honest |

I also match the markup to the visible page. [Google's general structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) say not to mark up content that is not visible to readers, and not to mark up misleading content. A repaired `@id` on a node that still prints an old phone number is only half a repair. The identifier and the facts both have to name the live company.

### WordPress and plugin settings

On WordPress I look at the SEO plugin's Knowledge Graph or Organization settings, then I look for a second schema plugin, then I look at the theme. One of those three is the keeper. The other two stop emitting Organization. If the plugin lets me set the organization `@id`, I set it to the keeper string and I leave it alone.

### Shopify, Wix, and hosted builders

Hosted builders often emit Organization or LocalBusiness from a store settings screen, then an installed app emits it again. I treat the builder's native graph as the keeper unless the app is the only graph that other templates already reference. Then I turn the duplicate app output off. I do not paste a third custom script "to unify them." A third script is how a two-node split becomes a three-node split.

### Custom sites and hard-coded graphs

On a custom site the graph usually lives in one layout or one schema helper. The split shows up when a page component also injects Organization, or when a preview deploy used a different host and that host got committed. I keep one helper, one `@id`, and I make page-level nodes point at it. After the change I read the built HTML, not only the source file.

## After the repair, prove the live HTML shows one company

The repair is done when the live rendered HTML shows one Organization `@id` for the company, on the live host, with child nodes pointing at that identifier. A local file that looks clean is not the proof. The live URL is the proof.

I sample the same four pages I used on the find pass: homepage, About, one service page, one article. I search for `application/ld+json` again. I search for the old host again. I search for the retired fragment again. If any of those strings still appear, the split is still live.

| Proof | What I want to see | What sends me back in |
| --- | --- | --- |
| Homepage rendered HTML | One full Organization node, keeper `@id` | Two Organization scripts, or a staging host |
| About and service pages | Pointers, or the same keeper `@id` | A second full company node |
| Article publisher | `{ "@id": "keeper" }` | A reprinted Organization with a new `@id` |
| Host strings | Live HTTPS canonical host only | `staging`, `localhost`, `http://`, mixed `www` |
| Rich Results Test on the live URL | Valid items, no second company required to explain the result | Valid items that still list two Organizations |

Then I use URL Inspection on the homepage and ask for a recrawl. [Google's Organization guide](https://developers.google.com/search/docs/appearance/structured-data/organization) says to allow time for recrawling and reindexing, and that it may take several days after publishing for Google to find and crawl a page. I do not treat a same-day search as the verdict.

I also recrawl About and one article if those templates were the ones inventing a second `@id`. A clean homepage with a dirty blog template still splits the publisher. The sample set is the proof, not the homepage alone.

If a later plugin update reprints Organization, the split comes back. I keep the keeper `@id` written down next to the plugin list so the next update has a string to match. That note is cheaper than rediscovering the split from a mixed citation.

If a structured data manual action is already on the property, that is a different report. The guidelines say a structured data manual action means the page loses eligibility for rich results, and that it does not affect how the page ranks in Google web search. I still repair the split graph. I also open the Manual Actions report and follow the reconsideration path Google names there.

Odds questions about schema and AI Overviews are a separate card. I keep that card on [whether schema markup changes AI Overview chances](/blog/does-having-schema-markup-increase-your-chances-of-appearing-in-ai-overv). This spoke stops at one company, one identifier, and live HTML that agrees.

### What I do not do after the graph is clean

I do not add a second Organization node "for the knowledge panel." I do not paste the homepage into `sameAs`. I do not invent a vendor `@id` on another host unless that IRI is a real profile I also list in `sameAs` on the keeper node. I do not leave the staging identifier in place because a redirect exists. A redirect can send a person to the live site. The identifier still names the old host until I change it.

## Frequently Asked Questions

### What is schema markup and why does it matter for AI visibility?

**Schema markup is the shared schema.org vocabulary that labels the company, pages, and facts on a site so machines can read them without guessing.** [Google's structured data introduction, last updated 10 December 2025](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), says structured data helps Google understand page content and gather information about the companies in the markup. For AI visibility, that labeled record is how an answer engine can name one business. A split `@id` graph labels two businesses, which is why this repair sits under the schema work even though the type catalog lives on the pillar.

### How does structured data help AI understand my website?

**Structured data gives machines explicit names for the things on a page, including who the publisher is and which URL is the organization's site.** Google recommends JSON-LD for that job in most cases, and JSON-LD uses `@id` to identify each node. If two plugins emit two Organization nodes with two identifiers, the website is asking the machine to understand two companies. One identifier lets every page point at the same publisher.

### How does structured data differ from unstructured content for AI indexing?

**Unstructured content is the visible prose a person reads, and structured data is the labeled record of the entities and facts in that prose.** Google still has to crawl and index the page. The labeled record helps disambiguate the company once the page is in the index. Duplicate `@id` nodes make that labeled record disagree with itself, even when the visible About page is clear.

### What is LocalBusiness schema and how does it help AI recommend me locally?

**LocalBusiness schema is the Organization subtype Google recommends for a local business such as a restaurant or a physical store, using the most specific subtype that fits.** [Google's LocalBusiness guide, last updated 8 September 2026](https://developers.google.com/search/docs/appearance/structured-data/local-business), is the implementation page for that markup. Each real location needs its own identifier. Two `@id` values for the same door split that location the same way two Organization identifiers split the brand.

### What is the difference between on-page structured data and entity authority?

**On-page structured data is the JSON-LD you publish on your own URLs, and entity authority is the wider confidence that those URLs, profiles, and citations all name the same real company.** Clean `@id` repair is the on-page half. If the homepage still emits two company nodes, third-party profiles have two records to match. After the identifiers agree, the [entity SEO audit](/blog/how-do-i-do-an-entity-seo-audit-for-my-website) is the sitting that compares the visible page, the rendered markup, and the tool line.

### Does Product schema affect ecommerce AI visibility?

**Product schema helps machines read a catalog item's name, offer, and availability when that markup matches the visible product page.** It does not repair a split Organization node. An ecommerce site can have honest Product blocks and still publish two company identifiers from the theme and an app. I fix the company `@id` first, then I keep Product `@id` values stable per SKU so one item does not become two products.

### Does Organization structured data create a Google Knowledge Panel?

**No. Organization markup can help Google understand and disambiguate the organization, and it can influence which logo is shown, and Google still does not guarantee a knowledge panel from that markup.** [Google's Organization guide, last updated 8 September 2026](https://developers.google.com/search/docs/appearance/structured-data/organization), says there are no required properties and that some properties work behind the scenes to disambiguate. Two Organization `@id` values work against that disambiguation. A missing panel is not proof the markup failed, and a panel is not a reason to keep a duplicate node.

### Does having structured data help me appear in AI Overviews?

**Google says structured data is not required for generative AI search, and that there is no special schema.org markup you need to add for those features.** [Google's guide to optimizing for generative AI features, last updated 10 July 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), still recommends structured data as part of ordinary SEO because it helps with rich result eligibility. I keep a clean Organization graph for that ordinary job. I do not keep a duplicate graph as an Overview bet. The odds card for that question lives on [schema markup and AI Overviews](/blog/does-having-schema-markup-increase-your-chances-of-appearing-in-ai-overv).

### What are the most important structured data types for ecommerce AI visibility?

**The useful ecommerce set is an honest Organization or OnlineStore node, Product and Offer markup that matches the visible price and availability, and only the extra types the page can support.** Google's Organization guide recommends OnlineStore for an ecommerce site. None of those types help if the store also emits a second Organization `@id` from an app. I lock one company identifier, then I keep Product identifiers stable. FAQ markup belongs only on pages with a real visible FAQ, and those rules stay in [FAQ schema and AEO for AI citation](/blog/faq-schema-and-aeo-the-highest-l%65verage-move-for-ai-citation).

## Get the weekly note on AI visibility repairs

I send one email a week with one repair from the work I actually run: a split graph, a crawler block, a citation mismatch, or a page that looks fine to a person and still names two companies to a machine. No recycled news roundups.

You can join the list on the [contact page](/contact), and every new post also publishes to the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next repair in your inbox, sign up on that page.
