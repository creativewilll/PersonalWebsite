---
title: "Multi-Location areaServed and Department Schema for Regional Businesses"
slug: "multi-location-areaserved-department-schema"
date: "2026-11-25"
lastModified: "2026-11-25"
author: "William Spurlock"
readingTime: 31
categories:
  - "AI Visibility"
  - "AI Visibility for Local Businesses"
tags:
  - "areaServed schema"
  - "department schema"
  - "multi-location LocalBusiness"
  - "parentOrganization"
  - "Google Business Profile"
  - "AI visibility"
  - "structured data"
  - "regional businesses"
featured: false
draft: false
excerpt: "Give each location its own LocalBusiness node, put areaServed on the towns that door covers, and nest department schema only inside that same building."
coverImage: "/images/blog/multi-location-areaserved-department-schema.png"
coverImageAlt: "Three small illuminated storefront models linked by warm filaments on a dark unmarked map plate under a hanging lamp."
seoTitle: "Multi-Location areaServed Schema | William Spurlock"
seoDescription: "Give each door its own LocalBusiness node, put areaServed on the towns that location covers, and nest department schema only inside that building."
seoKeywords:
  - "multi-location areaServed schema"
  - "department schema LocalBusiness"
  - "parentOrganization location pages"
  - "regional business structured data"
  - "Google Business Profile service area"
  - "LocalBusiness department markup"
  - "AI visibility multi-location"
aioTargetQueries:
  - "How should a multi-location business structure areaServed and department schema for AI?"
  - "What is LocalBusiness schema and how does it help AI recommend me locally?"
  - "Does a virtual office help AI visibility?"
  - "What should I do with the old street address after a move?"
  - "Does LocalBusiness schema replace a visible address on the page?"
  - "How far can a service area extend on a Google Business Profile?"
  - "Should a service-area business publish a street address for AI visibility?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "how-brand-consistency-and-nap-schema-build-entity-authority-for-ai"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "schema.org"
  - "Google Search Central"
  - "Google Business Profile"
  - "LocalBusiness"
  - "Organization"
  - "ChatGPT"
  - "Perplexity"
  - "Google AI Overviews"
  - "OpenAI"
serviceTrack: "ai-visibility"
---
# Multi-Location areaServed and Department Schema for Regional Businesses

A multi-location business should give each real door its own `LocalBusiness` node, put `areaServed` on the towns that door actually covers, and nest `department` schema only for a unit that lives inside that same building. The name, address, and phone contract under that graph lives in [how brand consistency and NAP schema build entity authority for AI](/blog/how-brand-consistency-and-nap-schema-build-entity-authority-for-ai). One corporate blob with three cities stuffed into a single address is how ChatGPT, Perplexity, and Google AI Overviews lose the shop they were trying to name.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. I run the studio as a solo operator, so the person who writes the location graph is the person who answers when a plugin prints one phone number for every city. The receipts behind this work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients.

This spoke stays on the regional graph: `areaServed` for the towns a location covers, `department` for a unit inside one door, and `parentOrganization` so each city still belongs to one brand. The city-level recommendation picture is in [AI visibility for local businesses getting recommended in your city](/blog/ai-visibility-for-local-businesses-getting-recommended-in-your-city). The examples below use `example.com`. That host is a stand-in, not a client.

Most regional owners find this after they open a second shop, add a pharmacy counter, or start dispatching from a second yard. The website still looks like one company. The markup still describes one door. The rest of this page is the repair for that mismatch.

## LocalBusiness schema is the node a city answer can name

LocalBusiness schema is the machine-readable record of one physical business or one branch of an organization. [schema.org's LocalBusiness type](https://schema.org/LocalBusiness) describes it as a particular physical business or branch, with examples that include a restaurant, a particular branch of a restaurant chain, a bank branch, and a medical practice. AI tools that recommend a local shop still need that same kind of node, even when they never show a Google rich result.

[Google's LocalBusiness structured data guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/local-business), says to define each local business location as a `LocalBusiness` type and to use the most specific subtype you can defend. Required properties for Google's local rich result are `name` and `address`. Recommended properties include `department`, `geo`, hours, `telephone`, and the location `url`. Because `LocalBusiness` is a subtype of `Organization`, Google also points owners at the Organization fields.

That guide is about Search and Maps. ChatGPT and Perplexity are doing a related job when someone asks for a plumber in Traverse City or a clinic in two towns over. They look for one business they can name, with a city, a phone, and a page that matches. A graph that names the brand and then hides every city behind headquarters makes that naming harder.

Google also says you can add `LocalBusiness` markup to any page on the site, and that it may make more sense on a page that contains information about the business. For a regional brand, that usually means the location page, not a blog post and not a careers page. The homepage can introduce the brand. The location page is where the door lives.

| What the live site shows | What a consumer can treat as one place | What usually happens in a city answer |
| --- | --- | --- |
| One location page, one `LocalBusiness` `@id`, that city's NAP | One door | The engine can name that shop |
| Three cities on one homepage node | One blob with mixed addresses | The engine often cites a directory instead |
| A department nested under the store that houses it | One building, two public counters | Hours and phones can differ without splitting the brand |
| A second city marked up as a `department` | A fake unit inside the first store | The second city never gets its own door |

The parent NAP spoke already covers string-identical name, street, suite, and phone. This page assumes that contract is already tight. The extra job for a regional brand is deciding which nodes are locations, which nodes are departments, and which towns each location is allowed to claim.

A subtype still matters. An HVAC shop can use `HVACBusiness`. A dental office can use `Dentist`. Google's guide says to use the most specific subtype possible, and that multiple types can be specified as an array when the business honestly offers more than one trade. A regional brand should use the same honest subtype on every location that does the same work.

### Why one homepage node fails a two-city brand

A shop owner reads "Northline HVAC" on the homepage and sees one company. A JSON-LD consumer reads one `@id` with two street addresses, or one address in Atlanta and a service list that also names Nashville. Those are two places. The brand can still be one company. The doors cannot share one `PostalAddress`.

[schema.org's Organization type](https://schema.org/Organization) gives you `parentOrganization` for the larger organization a branch belongs to, and `department` for a unit of that organization. Those are different relationships. A Nashville shop is a branch. A pharmacy counter inside the San Jose store is a department. Mixing those two jobs is the most common regional markup bug I see.

The homepage can still say the brand serves northern Michigan. That sentence is brand copy. It is not a substitute for two location nodes. If the only machine-readable address on the site is headquarters, a city ask for the second town has nothing local to attach to.

### What LocalBusiness does for a local recommendation

A local recommendation still starts with a place. The engine needs a name it can print, a city it can match, and a page it can cite. LocalBusiness markup puts those facts in a labeled record. It does not buy a ranking by itself, and Google's guide is clear that structured data features are not guaranteed to show.

What the markup does buy is less guessing. If the Traverse City page names Traverse City in the HTML and in the JSON-LD, an engine that fetches that URL has one door. If the page says Traverse City and the JSON-LD still prints the old headquarters suite, the engine has two doors and no reason to trust either one.

## How should a multi-location business structure areaServed and department schema for AI?

**Give the brand one `Organization` node, give each staffed location its own `LocalBusiness` node with that city's NAP and `parentOrganization`, put `areaServed` on the towns that location actually covers, and nest `department` only for a public unit inside that same building.** The city page, the Business Profile, and the JSON-LD have to describe the same door.

Headquarters is the brand. Each location is a place a customer can visit or a yard that actually dispatches. Each department is a counter, clinic, or service desk that lives inside one of those places and has its own hours, phone, or category. `areaServed` is the coverage statement for a location that travels to the customer, or for a hybrid shop that both receives people and drives out.

[schema.org's areaServed property](https://schema.org/areaServed) is defined as the geographic area where a service or offered item is provided. It accepts an `AdministrativeArea`, a `GeoShape`, a `Place`, or plain text, and it can sit on `Organization` or `Service`. [schema.org's department property](https://schema.org/department) is a relationship between an organization and a department of that organization, also described as an organization, so the department can carry its own URL, logo, and hours. The examples schema.org gives are a store with a pharmacy, or a bakery with a cafe.

Google's LocalBusiness guide, last updated September 8, 2026, documents `department` as a nested `LocalBusiness` and shows a store with a pharmacy that keeps the same street address and a different phone and hours. Google's supported-property table for that rich result does not list `areaServed`. I still ship `areaServed` when the coverage is real, because schema.org defines the property and because the same towns should already be visible on the page and on the Business Profile. Markup is a description of coverage. It is not a documented Google rich-result switch.

[Google's Business Profile representation guidelines](https://support.google.com/business/answer/3038177?hl=en) add the listing side of the same split. All locations of a chain must share the same name unless the real-world representation consistently varies. If the business has different locations with separate service areas and separate staff at each location, Google allows one profile for each location. That listing rule and the schema rule point the same way: one brand, one profile and one node per staffed door.

### The four-layer graph I actually ship

| Layer | Schema role | URL | What it is allowed to claim |
| --- | --- | --- | --- |
| Brand | `Organization` with `@id` `#organization` | `/` or `/about` | Brand name, logo, `sameAs`, corporate contact |
| Location | `LocalBusiness` or subtype, `@id` `#location-city` | `/locations/city` | That city's NAP, hours, phone, `areaServed` |
| Department | Nested `LocalBusiness` under that location | Location page, or its own URL if the department has one | Department name, hours, phone, category |
| Coverage | `areaServed` on the location, and on a `Service` if the offer is geo-limited | Same location URL | Named cities or postal codes that location serves |

Each location sets `parentOrganization` to the brand `@id`. Each department sits in the `department` array of the location that houses it. The `/locations` index can list every city. A blog post footer should not dump every street address on every URL.

The brand node does not need a street address for every city. It needs a stable `@id`, the public brand name, the logo, and the profiles that prove the brand exists. Location facts belong on location nodes. If headquarters also receives customers, that office can be its own location node with its own NAP. It should not become a dumping ground for every other city's street.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Northline HVAC",
      "url": "https://example.com/",
      "logo": "https://example.com/images/logo.png"
    },
    {
      "@type": "HVACBusiness",
      "@id": "https://example.com/#location-traverse-city",
      "name": "Northline HVAC",
      "url": "https://example.com/locations/traverse-city",
      "telephone": "+1-231-555-0148",
      "parentOrganization": { "@id": "https://example.com/#organization" },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "418 Front St",
        "addressLocality": "Traverse City",
        "addressRegion": "MI",
        "postalCode": "49684",
        "addressCountry": "US"
      },
      "areaServed": [
        { "@type": "City", "name": "Traverse City" },
        { "@type": "City", "name": "Garfield Township" }
      ]
    }
  ]
}
```

Adapt that shape to the real NAP. Do not invent coordinates, suite numbers, or towns the crew does not actually cover. The second city gets a second node with its own `@id`, its own URL, and its own `areaServed` list. It does not get appended to the first city's `streetAddress`.

### Stable identifiers across every city page

JSON-LD identity lives on `@id`. The Traverse City node should keep `https://example.com/#location-traverse-city` on the Traverse City page, and the brand node should keep `https://example.com/#organization` everywhere the brand is named. A plugin that invents `#localbusiness` on the homepage and `#location` on the city page has already split the graph.

I reuse the same brand `@id` on every location page as a reference, not as a second full Organization blob with a different logo. The location node carries the door. The brand node carries the company. That split is what lets an engine walk from a city answer back to one business.

## A department lives inside one door, not across the region

A department is a unit of one organization, not a second city with a borrowed brand name. schema.org's department definition uses a store with a pharmacy, or a bakery with a cafe. Google's September 8, 2026 LocalBusiness guide uses the same idea: departments with their own hours or telephone numbers get nested `department` elements, and properties that differ from the main store are defined on the department.

Google's naming rule on that same guide is specific. Include the store name with the department name in the form `{store name} {department name}`, such as `gMart` and `gMart Pharmacy`. If the department name is already its own brand, specify the department name by itself, such as `Best Buy` and `Geek Squad`.

Google's Business Profile representation guidelines add the listing side. Publicly facing departments that operate as distinct entities should have their own page. The exact name of each department must differ from the main business and from other departments. Those departments typically have a separate customer entrance and should each have distinct categories. Hours may differ from the main business. Google's acceptable examples include Walmart Vision Center, Sears Auto Center, and Massachusetts General Hospital Department of Dermatology. The Apple products section of Best Buy and the hot food bar inside Whole Foods Market are not acceptable as distinct department profiles.

| Situation | Markup | Business Profile |
| --- | --- | --- |
| Pharmacy inside the same store, different hours and phone | Nested `department` on that store's `LocalBusiness` | Separate department profile if it is a distinct public entity |
| Second city with its own staff and street address | Separate `LocalBusiness` with `parentOrganization` | Separate location profile |
| Sales desk that shares the store name, hours, and entrance | Keep it on the main location node | Do not invent a second profile |
| Same brand, two towns, one call center number | Two location nodes, local phones where you have them | One profile per staffed location |

A regional HVAC company with a Traverse City shop and a Petoskey shop does not have two departments. It has two locations. A clinic with a main office and a public lab window that keeps different hours can have a department. The test is the building and the public counter, not the org chart.

Google's representation guidelines also say there should only be one profile per business, with exceptions for individual practitioners and departments. That is why a second city is a second location profile, and why a department profile is allowed only when the department is a distinct public entity. A keyword page is not a department.

### Hours and phones that actually belong to the department

If the pharmacy closes at 7 while the store stays open until midnight, those pharmacy hours belong on the department node and on the department profile. Copying the store hours onto the pharmacy is how a voice answer tells someone the counter is open when the pharmacist already left.

Google's representation guidelines also say that if a business has departments, the department profile should carry that department's hours and the main profile should carry the main business hours. The phone should connect to that location. A corporate switchboard that cannot reach the department is a customer problem, and it is also a citation problem when the markup prints a number nobody at that counter answers.

The nested department still shares the building. Google's own department example keeps the pharmacy on the same street address as the store and changes the phone, the price range, and the hours. That is the pattern. Same door, different public counter. A different city is a different door.

```json
{
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": "https://example.com/#location-san-jose",
  "name": "Northline Supply",
  "url": "https://example.com/locations/san-jose",
  "telephone": "+1-408-555-0190",
  "parentOrganization": { "@id": "https://example.com/#organization" },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1600 Saratoga Ave",
    "addressLocality": "San Jose",
    "addressRegion": "CA",
    "postalCode": "95129",
    "addressCountry": "US"
  },
  "department": [
    {
      "@type": "Pharmacy",
      "name": "Northline Supply Pharmacy",
      "telephone": "+1-408-555-0191",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "1600 Saratoga Ave",
        "addressLocality": "San Jose",
        "addressRegion": "CA",
        "postalCode": "95129",
        "addressCountry": "US"
      }
    }
  ]
}
```

Use that nested shape only when the pharmacy is real, public, and staffed. Do not nest Petoskey under Traverse City and call it a department because both shops sell furnaces.

### When a department earns its own URL

If the department has its own public page, that page can carry the department node and point back at the store. If the department only exists as a counter inside the store, nest it on the location page and keep the visible hours on that same page. A department URL with no visible hours, no phone, and no entrance facts is a thin page, and thin pages do not help a city answer.

Google's department examples also require a different most-representative category from the main business. Wells Fargo is a bank. Wells Fargo Advisors is a financial consultant. If the "department" uses the same category, the same hours, and the same entrance as the store, it is not a department. It is a section of the store.

## areaServed names the towns that location actually covers

`areaServed` is the coverage statement for a location, not a wish list of every town the owner would like to rank in. schema.org defines it as the geographic area where a service or offered item is provided, and it supersedes the older `serviceArea` property. For a regional brand, that statement belongs on the location that actually sends the crew, and it should name the same cities or postal codes the Business Profile already lists.

[Google's service-area help for Business Profile](https://support.google.com/business/answer/9157481?hl=en) says you can set up to 20 service areas based on the cities, postal codes, or other areas you serve. You cannot set the service area as a radius. If an old radius is still on the profile, Google says you cannot edit it as a radius and you must specify cities, postal codes, or another type of area. The same help page says the boundaries of the overall area should not be more than about 2 hours of driving time from where the business is based, and that you should be as specific and accurate as possible.

Google's representation guidelines add the multi-yard rule. A service-area business that travels to customers is allowed one profile for the whole area it serves. If the business has different locations with separate service areas and separate staff at each location, Google allows one profile for each location. That is the regional pattern. Each yard gets a profile, a location page, a `LocalBusiness` node, and an `areaServed` list that matches that yard.

schema.org's own `areaServed` example uses a `GeoCircle` with a midpoint and a radius for a police station. That shape is valid vocabulary. Google's Business Profile no longer lets you set a service area as a radius. For a regional shop I prefer named cities or postal codes, because those are the same names the profile can list and the same names a person can read on the location page.

| Coverage fact | Put it here | Leave it off |
| --- | --- | --- |
| Towns this yard actually dispatches | Location `areaServed` and the location page | The brand homepage as a 40-town dump |
| Cities on the Business Profile | The same names in schema and visible copy | Extra towns the profile does not list |
| A hybrid shop that also receives customers | Street address plus `areaServed` | A hidden address with no coverage list |
| A town the crew drove through once | Nowhere | `areaServed` |

Google's LocalBusiness rich-result table still requires `address` for that Search feature. A service-area shop that hides the street on the profile should not invent a public lobby in JSON-LD just to satisfy a validator. The honest graph for that shop is the brand, the location node that matches the profile policy, and `areaServed` for the towns the profile already names. The visible page still has to say those towns in plain language, because a crawler that never reads JSON-LD can still quote the HTML.

A hybrid shop is the middle case. Google's service-area help says a hybrid business serves customers at its address and also visits or delivers to them. That shop can show the storefront address, set hours for when staff is available, and also list a service area. The markup should do the same: print the street, and list the towns the crew actually covers.

### Match the profile list, then stop

If Traverse City's profile lists Traverse City and Garfield Township, those two names belong in `areaServed`. Adding Petoskey because the brand also has a Petoskey yard teaches the graph that one door covers both towns. Petoskey's towns belong on Petoskey's node.

I also keep `areaServed` off a pure storefront that never leaves the building, unless the page is honestly describing a delivery or visit radius the business actually runs. A bakery that only sells at the counter does not need a 20-city coverage array. A bakery that delivers to three named towns can say so.

Twenty is a cap, not a target. Google's help page says you can set up to 20 service areas. Filling all 20 with towns the crew rarely reaches makes the coverage statement weaker, not stronger. List the towns you actually serve, in the same names the profile uses, and stop.

### Put the same towns in the HTML

A crawler that never reads JSON-LD can still quote a location page. If `areaServed` names Garfield Township and the page never mentions Garfield Township, the coverage statement lives only in markup. I put the towns in a short visible list on the location page, using the same names as the profile and the schema. That is the coverage contract.

Do not turn that list into a pile of thin town pages. This spoke is about the location graph. A page that exists only to repeat a town name, with no staff, no proof, and no real offer, is a different problem. The honest location page plus matching `areaServed` is the job here.

## Does LocalBusiness schema replace a visible address on the page?

**No. LocalBusiness schema describes the door. It does not replace the address, hours, or phone a person can read on the location page.** Google's LocalBusiness guide says you can add the markup to any page, and that it may make more sense on a page that contains information about the business. Hidden JSON-LD with a street the HTML never prints is a second record, not a substitute for the first.

The parent NAP spoke already treats schema as a contract with the visible site and the Business Profile. For a multi-location brand, that contract is per URL. The Traverse City page shows Traverse City's street, suite, phone, and hours. The JSON-LD on that URL repeats those same facts. The Petoskey page does the same for Petoskey. A shared footer that prints both streets on both pages makes the visible HTML disagree with the node that URL is supposed to own.

Google's LocalBusiness guide still tells owners to validate with the Rich Results Test and to inspect how Google sees the page. A passing test does not prove the HTML matches. I read the page first. If a customer cannot find the street, the hours, or the towns served without opening view-source, the markup is ahead of the page.

Google's guide also says it may take several days after publishing for Google to find and crawl a page. That lag is a reason to keep the visible page honest on day one. An engine that fetches the URL before the rich result updates still reads the HTML. If the HTML is empty of the door, the citation has nothing local to quote.

### What the location page has to print

- The public name for that location, matching the profile.
- The street, suite, city, region, and postal code, or a clear service-area statement if the profile hides the street.
- The phone that rings that location.
- The hours for that location, and department hours if a nested counter keeps different hours.
- The towns or postal codes that location actually covers, in the same names the profile uses.

Schema can repeat those facts. It cannot be the only place they exist. Answer engines quote pages. A city answer that cites a location URL should be able to find the same door in the HTML that the JSON-LD named.

I also keep the location `url` in schema pointed at that same page. Google's LocalBusiness guide says the location URL must be a working link to the specific business location. A markup `url` that points at the homepage while the customer is on the city page is another split.

### Visible hours beat a hidden hours object

If the pharmacy closes earlier than the store, both hour sets have to be readable on the page. A nested `openingHoursSpecification` that the HTML never prints is the same class of problem as a hidden street. Voice answers and AI answers both fail when the page and the markup disagree about when a counter is open.

Holiday hours belong in the same sitting. Google's LocalBusiness guide documents seasonal hours with `validFrom` and `validThrough`. If the store posts holiday hours on the profile and the location page still shows the regular week, the graph is already stale.

## Virtual offices, leftover doors, and a move

A rented mailbox is not a second location, and an old street is not a coverage claim. Google's representation guidelines say a virtual office, meaning a rented physical mailing address the business does not operate from, is not eligible for a Business Profile. The same guidelines say a co-working office needs clear signage, customer visits during stated hours, and staff from that business on site. If those facts are missing, the address does not belong on the profile, and it does not belong in `LocalBusiness` markup either.

That is the virtual-office answer for AI visibility. A second city that exists only as a mailbox does not become a location node. It does not get `areaServed` for every town around that mailbox. Engines that reconcile a brand look for a real door or an honest service area. A rented suite with no staff is neither.

Google's representation guidelines also say service-area businesses cannot list a virtual office unless that office is staffed during business hours. A regional brand that wants a pin in a city it does not staff is asking for a location node it cannot defend. Staff the yard, or leave that city on the coverage list of a real yard.

A move is a different job. [Google's Business Profile address help](https://support.google.com/business/answer/2853879?hl=en) says adding or updating a business address may require verifying the business again, and that a storefront address belongs only where the location has permanent signage and can make in-person contact during stated hours. [Google's edit-profile help](https://support.google.com/business/answer/3039617?hl=en) says that if you move to a new address after verification, you must verify the business again. [Google's review-move help](https://support.google.com/business/answer/3098204?hl=en) says that if you move and keep the same business name, Google will transfer reviews automatically, and that you should not create a new profile because of a change in physical location.

So the old street comes off the location page, the footer, the JSON-LD, and the directories in the same week the new street goes on. The `@id` for that location can stay the same if the URL stays the same. The `PostalAddress` cannot. Leaving the old street in schema after the profile moved is how an answer engine keeps sending people to a door you no longer staff.

Google's address help also says profile changes usually take about 10 minutes to show, and in some cases can take up to 30 days. That lag is another reason to update the site and the directories in the same week. The live page should not keep advertising the old door while the profile is in review.

### What to do with the old street after a move

Update the location page first, then the markup, then the Business Profile, then the directories that still print the old line. Keep the location URL if you can, so citations already pointing at that page still resolve. If the old URL has to change, redirect it to the new location page and keep the NAP on the surviving URL.

Do not leave the old street in `areaServed`. A former address is not a town you serve. Do not keep a second `LocalBusiness` node for the closed door in case a model still remembers it. One live location, one live address, one live profile.

If only one city in a regional brand moved, only that location node changes. The other cities keep their streets, their `@id` values, and their `areaServed` lists. A move is a per-door job. It is not a reason to rebuild the brand node or to invent a new Organization `@id`.

### Directories still printing the old door

Yelp, Apple, Bing Places, and trade directories often lag a move by weeks. An answer engine that cites a directory can keep sending people to the old street even after the site is clean. After the location page and the profile move, I walk the same directories the parent NAP spoke already named and make the old line match the new door.

That directory pass is still per location. The Petoskey listing should not inherit Traverse City's new street. Each directory row belongs to one door.

## Each location page carries its own graph

Each location URL should emit one location node, the brand reference, and any departments that live in that building. The homepage can carry the `Organization` node and a list of location `@id` references. It should not carry three full `PostalAddress` blocks and call that a multi-location graph.

Google's LocalBusiness guide says the location `url` must be a working link to that specific business location. That is why `/locations/traverse-city` exists. A city answer that cites the homepage still has to find a path to the door. A city answer that cites the location page should find that door immediately, in HTML and in JSON-LD.

[Google's local ranking tips](https://support.google.com/business/answer/7091?hl=en) say local results are mainly based on relevance, distance, and prominence, and that prominence includes how many websites link to the business and how many reviews it has. Complete and accurate Business Profile information is part of that picture. Schema does not replace those facts. It keeps the site from contradicting them.

| Page | Nodes on that URL | Visible facts |
| --- | --- | --- |
| Homepage | `Organization`, plus location `@id` references | Brand, locations index link, no mixed street dump |
| `/locations` | Item list of location URLs | Every city, each with its own link |
| `/locations/traverse-city` | That city's `LocalBusiness`, `parentOrganization`, `areaServed`, nested departments | That city's NAP, hours, towns served |
| A department URL, if one exists | That department, linked back to the parent store | Department name, hours, phone, entrance facts |

I also keep `branchCode` off the public name. schema.org defines `branchCode` as a short store code assigned by the parent organization. Google's representation guidelines say store codes do not belong in the Business Profile name. The code can live in a URL path. It should not turn "Northline HVAC" into "Northline HVAC 0148" on the profile or in schema `name`.

Chain name consistency matters here too. Google's representation guidelines say all locations of a business in the same country must have the same name, with limited exceptions for sub-brands and departments. Schema `name` on each location node should follow that same public name. A city page that calls the shop "Northline HVAC Traverse City" while the profile says "Northline HVAC" is another string split.

### parentOrganization is the brand glue

[schema.org's parentOrganization property](https://schema.org/parentOrganization) is the larger organization this organization is a sub-organization of. It supersedes `branchOf`. Each location node should point at the same brand `@id`. Each department can point at the location that houses it, or sit nested in that location's `department` array. Either way, a consumer can walk from the pharmacy counter back to the store, and from the store back to the brand.

If the homepage Organization `@id` is `https://example.com/#organization` and the Traverse City node points at `https://example.com/#org`, the brand has split again. The parent NAP spoke covers string matching. This spoke adds identifier matching across locations.

schema.org also defines `subOrganization` as the inverse of `parentOrganization`, and it notes the more specific `department` property. I use `parentOrganization` on the location node because that is the pointer from the city back to the brand. I use nested `department` when the unit lives inside that city. I do not use both relationships to describe the same second store.

### One graph per location URL

A plugin that prints the full multi-location graph on every URL makes every page look like every door. The Traverse City page should describe Traverse City. The Petoskey page should describe Petoskey. The homepage can name the brand and link the cities. That is enough for a consumer to find the right node without reading three streets on a blog post.

If a location page also sells a service that only that yard offers, a `Service` node can carry its own `areaServed`. schema.org allows `areaServed` on `Service` as well as on `Organization`. Keep that service coverage inside the towns that yard already claims. Do not let a service block quietly add towns the location node does not serve.

## The weekly check that every door still matches

A regional graph drifts the week someone changes a suite number on one profile, adds a town to one yard, or copies last year's location block onto a new city page. The check is boring on purpose. Open each location URL, open that location's Business Profile, and read the JSON-LD on that URL. The street, phone, hours, and towns served have to be the same door.

I run that check after a move, after a new department opens, and after any plugin update that rewrites schema. Google's LocalBusiness guide says recrawl can take several days, so a same-day profile edit will not show up in every answer immediately. The job that week is still to make the three surfaces agree, then wait for the recrawl instead of adding a second node to help.

| Check | Pass | Fail |
| --- | --- | --- |
| Location page HTML | Prints that city's NAP and towns | Prints headquarters NAP or every city |
| Location JSON-LD | One `@id`, that city's address, matching `areaServed` | Two addresses, or towns from another yard |
| Business Profile | Same name, same door or hidden street plus the same service areas | Old street, virtual office, or a 40-town radius leftover |
| Department | Nested under the store that houses it, with its own hours if they differ | Marked up as a second city, or given the store's hours when the counter is closed |
| Brand node | One Organization `@id` reused by every location | A new Organization `@id` on each city page |

If a row fails, fix that row. Do not add another schema type to paper over a mismatch. The parent NAP spoke is the string-matching sitting. This sitting is the regional graph sitting. After both are clean, the city recommendation work lives on the local visibility pillar.

I also check the Rich Results Test after a graph change, then I read the live HTML. The test can pass while the page still prints a different suite. The test is a syntax and eligibility check. The weekly check is a same-door check.

### A short sitting for a two-yard brand

1. List every staffed door and every public department.
2. Confirm each door has a location URL, a profile, and one `LocalBusiness` `@id`.
3. Confirm each department is nested under the store that houses it, or has its own URL if the department is a distinct public entity.
4. Copy the profile service areas onto the matching location page and into `areaServed`.
5. Point every location node at the same brand `@id`.
6. Read the live HTML and the JSON-LD on each location URL.
7. Wait for recrawl, then ask a city question in ChatGPT, Perplexity, and Google AI Overviews and open the cited page.

That sitting does not replace the parent NAP string match. It assumes the strings already match, then checks that each string is attached to the right door.

### What this spoke does not own

Single-location NAP matching stays on the parent. City-page writing for a one-door shop stays on the local visibility pillar. Doorway pages that exist only to name a town the business does not serve are a different problem, and they are not a substitute for `areaServed` on a real location. This page owns the graph that tells an engine which door covers which towns, and which counter lives inside which door.

If the brand still has one shop, stop here and fix that one door. The regional graph only starts when a second staffed location, a real department, or a real service area enters the picture.

## Frequently Asked Questions

### Can Perplexity find and recommend local businesses?

**Yes. Perplexity can find and recommend local businesses when its live web search can reach pages that name the shop, the city, and the service.** [Perplexity's help article on how it works, last modified December 22, 2026](https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work), says it searches the internet in real time and returns numbered citations to the original sources. A location page that prints the city, the towns served, and the phone gives that search a page to cite. A homepage that never names the city leaves Perplexity reading directories instead.

### How does ChatGPT recommend local businesses?

**ChatGPT recommends local businesses by rewriting the ask into a place-aware search, then citing pages and listings that match that place.** [OpenAI's ChatGPT search help, updated December 23, 2026](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt), says ChatGPT can use location information to find local results, including restaurants and healthcare providers, and that a "near me" restaurant ask can be rewritten into a city query such as "top restaurants San Francisco." Device location sharing is optional and off by default. The longer sitting on that rewrite is [how ChatGPT recommends local businesses](/blog/how-does-chatgpt-recommend-local-businesses).

### Should a service-area business publish a street address for AI visibility?

**No. A service-area business that does not receive customers at the shop should hide the street on the Business Profile and should not invent a public lobby in schema.** Google's service-area help says that if you do not serve customers at the business address, you remove the address from the profile. Google's address help says you should only hide the address if the business is a service-area business. The location page can still name the towns served. The markup should match that policy.

### How do local business directories affect AI recommendations?

**Directories affect AI recommendations because answer engines often cite the listing pages they can fetch when the business site is thin, mixed, or missing the city.** Google's local ranking tips say prominence includes how many websites link to the business. Perplexity's help docs say answers cite the sources its search finds. If Yelp, Apple, or a trade directory still prints an old suite or a headquarters phone for a city shop, that listing can become the cited record. Keep directory NAP identical to the location page.

### How far can a service area extend on a Google Business Profile?

**A Business Profile service area can list up to 20 cities, postal codes, or other named areas, and Google says the overall boundary should not be more than about 2 hours of driving time from where the business is based.** The service-area help page also says you cannot set the area as a radius, and that approved edits may take up to 48 hours to show. Google's representation guidelines add that larger areas may be appropriate for some businesses. Match `areaServed` to that same list.

### Does having a physical address listed consistently across the web help AI visibility?

**Yes, when the page, the markup, and the Business Profile name the same real door, and no when a second street or a rented mailbox is in the mix.** Google's representation guidelines require a precise, accurate address or service area, and they reject virtual offices that the business does not operate from. The dedicated sitting on that address question is [whether a physical address listed consistently across the web helps AI visibility](/blog/does-having-a-physical-address-listed-consistently-across-the-web-help-a). For a regional brand, consistency is per location, not one headquarters line copied onto every city.

### What role do local news mentions play in AI visibility for small businesses?

**Local news mentions give an answer engine a third-party page that can name the shop, the city, and the work, which helps when the engine is choosing whom to cite.** A regional brand still needs the location page and the profile to agree, because a news story that names the brand and never names the city does little for a city ask. A Traverse City story that names the Traverse City shop is useful. A brand mention with no city attached does not repair a mixed location graph.

### How do I check that the address on my page, my schema, and my Business Profile is the same door?

**Open the location URL, the JSON-LD on that URL, and that location's Business Profile, then compare street, suite, city, postal code, phone, and hours as one string.** Google's address help says to include building, suite, and floor numbers that are part of the official address. If the profile hides the street because the shop is service-area only, the page and the markup should hide it too and show the same service areas. A suite that appears on the profile and disappears on the page is a mismatch.

### How do I rank in AI search for local service keywords?

**You get recommended for local service keywords when the city, the service, and the door agree on a page an engine can fetch, not when a keyword is stuffed into schema `name`.** Google's local ranking tips say there is no way to request or pay for a better local ranking, and that results rest on relevance, distance, and prominence. ChatGPT search help says placement is not guaranteed. For a regional brand, the practical work is one honest location page per staffed door, matching `areaServed`, and a department graph that does not pretend a second city is a counter inside the first store.

## Get the weekly note on location schema

I send one email a week with one cleanup from the work I actually run: a second city marked up as a department, an `areaServed` list that names towns the yard does not cover, or a location page whose JSON-LD still prints last year's street. No recycled news roundups.

You can join the list on the [contact page](/contact), and every new post also publishes to the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next location-schema cleanup in your inbox, sign up on that page.
