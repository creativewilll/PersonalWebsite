---
title: "Why Accordion Tabs and Click-to-Expand Text Get Skipped by AI Crawlers"
slug: "why-accordion-tabs-and-hidden-dom-text-hurt-ai-citations"
date: "2026-11-21"
lastModified: "2026-11-21"
author: "William Spurlock"
readingTime: 33
categories:
  - "AI Visibility"
tags:
  - "accordion tabs"
  - "hidden DOM text"
  - "click-to-expand"
  - "AI crawlers"
  - "AI citations"
  - "ChatGPT"
  - "Perplexity"
  - "JavaScript SEO"
featured: false
draft: false
excerpt: "Accordion tabs and click-to-expand blocks hide service copy from AI crawlers that never tap. Keep the answers in the first HTML so ChatGPT can quote them."
coverImage: "/images/blog/why-accordion-tabs-and-hidden-dom-text-hurt-ai-citations.png"
coverImageAlt: "A closed stack of dark accordion panels on a slate desk, with a thin seam of warm light leaking from one barely opened fold."
seoTitle: "Accordion Tabs Hide Copy From AI | William Spurlock"
seoDescription: "Accordion tabs hide copy from AI crawlers that never click. Keep answers in the first HTML so ChatGPT, Perplexity, and Google can quote the page."
seoKeywords:
  - "accordion tabs AI crawlers"
  - "hidden DOM text AI citations"
  - "click-to-expand text ChatGPT"
  - "JavaScript accordion AI visibility"
  - "tabs hide content from Perplexity"
  - "FAQ accordion first HTML"
  - "Googlebot does not click tabs"
aioTargetQueries:
  - "Do AI crawlers read text hidden inside JavaScript accordions and tabs?"
  - "Does Organization structured data create a Google Knowledge Panel?"
  - "Does Organization markup get a brand into Google AI Overviews?"
  - "How does structured data differ from unstructured content for AI indexing?"
  - "Does a green Rich Results Test mean an AI Overview will show?"
  - "Can a visitor still open the accordion if the answers stay in the first HTML?"
contentCluster: "ai-visibility-fundamentals"
pillarPost: false
parentPillar: "schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility"
entityMentions:
  - "William Spurlock"
  - "Spurlock Studios LLC"
  - "Google"
  - "Googlebot"
  - "Google Search Central"
  - "Google AI Overviews"
  - "ChatGPT"
  - "OpenAI"
  - "OAI-SearchBot"
  - "Perplexity"
  - "Claude"
  - "schema.org"
  - "Rich Results Test"
serviceTrack: "ai-visibility"
---
# Why Accordion Tabs and Click-to-Expand Text Get Skipped by AI Crawlers

AI crawlers skip a lot of accordion and tab copy because they never tap, and most of them keep the HTML that arrived before any click. If the price, the service area, or the FAQ answer only appears after someone expands a panel, ChatGPT and Perplexity quote whatever was actually in that first fetch.

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. The technical parent for this spoke is [schema, structured data, and entity SEO](/blog/schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility). Markup can label a page. It still cannot quote a sentence the crawler never received.

The receipts behind that work are 600+ automations built, with 500+ live, 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients. I've been SEO certified since 2021, and the same first-fetch test I used for Google still decides whether an answer engine can name you.

A shop owner can write a clean service page, tuck the useful answers into neat accordions, and still lose those answers in ChatGPT. The visitor with a browser eventually sees the copy. The crawler that never clicks sees the headings and a stack of closed panels.

That's the split I want you to hold. Access rules decide if the bot may knock. The HTML on first load decides what the bot can quote. Accordion tabs sit on the second half of that split, which is why a page can look finished in Chrome and still go quiet in an AI answer.

I already listed the broader hide patterns in [the website mistakes that hide your business from AI search engines](/blog/website-mistakes-that-hide-your-business-from-ai-search-engines). This piece stays on accordion tabs, click-to-expand blocks, and hidden DOM text. Cookie walls are a different failure, and I covered those in [why cookie banners hide body copy from AI crawlers](/blog/cookie-banners-hiding-body-copy-from-ai-crawlers).

The primary question is simple. Do AI crawlers read text hidden inside JavaScript accordions and tabs? They read it when the sentences are already in the HTML. They miss it when a click is what creates the sentences. Everything below is that test, applied to service pages, product tabs, and FAQ stacks.

## Click-to-expand copy never reaches a crawler that skips the click

Most answer engines keep the document they fetched, then move on. If that document already contains the headline, the first answer, the hours, and the service area, the engine has something to quote. If that document is a title, a row of closed accordion labels, and a footer, the engine quotes the thin page.

That's a different problem from blocking a bot in a text file. Access rules decide whether the crawler may knock. First-load HTML decides what the crawler actually takes home. I still see owners fix robots.txt, then leave the only useful sentences behind a Read more button.

[Google's JavaScript SEO basics, last updated March 4, 2026](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), still tell site owners that server-side rendering or prerendering is a good idea because the site gets faster for users and crawlers, and because not all bots can run JavaScript. That last clause is the one that matters here. Google can wait in a rendering queue. A lot of answer-engine fetchers never join that queue, and none of them tap an accordion.

The first response is also the cheapest document on the site. It doesn't need a click, a cookie, or a second round trip. If the useful copy is missing there, every later improvement is happening on a page the crawler already left.

### The first HTML is the document most answer engines keep

Open a page, view the raw HTML, and read it the way a tired crawler would. The useful test is simple. Can you find the H1, the first two sentences of the answer, and the offer without clicking a panel and without running a script?

If the raw HTML is a stack of accordion titles and empty panels, the crawler has the same thin page. Your designed layout can still look perfect in Chrome after someone expands the answers. The first fetch already happened.

I treat that raw HTML as the published page for AI. The pretty version after a click is the human page. Both can exist. Only one of them gets quoted when the fetcher never clicks.

Look for the sentences a buyer would actually ask about. Hours, city, price band, ship window, and the first answer paragraph all belong in that raw file. If those lines only appear after a tap, the crawler never received them.

I search View Source for one sentence from inside a closed panel. If the search finds it, the accordion is a view layer. If the search misses it, the panel is a hole. That one search beats a design review, because the design can look finished while the document is still empty.

Don't trust a logged-in preview either. Some builders show the expanded editor state to the owner and the collapsed public state to everyone else. Check the public URL, in a private window, with no leftover clicks from your last edit.

### A pretty accordion in Chrome is a second page the bot never opens

Owners check the site the way a customer checks it. They land, tap the first accordion, scroll, and see the article. That path is real for people. It's a second path the crawler often never takes.

[Helen Pollitt, writing in Search Engine Journal on January 8, 2026](https://www.searchenginejournal.com/ask-an-seo-can-ai-systems-llms-render-javascript-to-read-hidden-content/563731/), put the Google side in plain language. Googlebot doesn't have the ability to switch between tabs or click open an accordion. The copy has to sit in the page on first load, even if a person still has to tap to see it.

So even Google, which does run JavaScript, starts each URL without your visitor's click. Answer engines that skip JavaScript entirely never get a second chance. They keep the first HTML and move on.

I watch owners test the site on a laptop after they already opened every panel. The answers are on screen, so they assume the answers are always visible. A crawler doesn't inherit last week's click. It starts cold, every time.

The same cold start hits a buyer who asks ChatGPT to open the URL. ChatGPT-User is the fetch a person triggers, according to [OpenAI's crawler overview](https://developers.openai.com/api/docs/bots). That fetch is not a browsing session. It doesn't tap plus icons, and it doesn't wait around for a panel animation to finish.

If the useful paragraph only exists after that animation, the buyer hears a thin answer or a competitor's page. The accordion still looks tidy on your phone. The citation already left.

| What a person does | What most AI crawlers do | What gets quoted |
| --- | --- | --- |
| Lands, taps the accordion, reads the answer | Fetches the URL once and keeps that HTML | Only the sentences already in that HTML |
| Switches tabs to see shipping, warranty, and specs | Never switches tabs | The default tab, if that tab was in the HTML |
| Hits Read more and waits for the rest of the article | Never hits Read more | The teaser, or nothing useful |
| Sees a finished service page | Sees closed labels and a footer | A competitor whose answers were already open in HTML |

## Do AI crawlers read text hidden inside JavaScript accordions and tabs?

**Sometimes, and only when the sentences already sit in the HTML on first load. If the accordion or tab injects the answer after a click, most AI crawlers never see it, because they don't click and many of them never run the script that would fill the panel.**

That's the whole exam. Collapsed on screen is fine. Missing from the HTML is the failure. Owners mix those two setups up because both look like a tidy accordion in the browser.

[Glenn Gabe, on October 19, 2026](https://www.gsqi.com/marketing-blog/can-ai-search-platforms-render-javascript/), asked ChatGPT, Claude, Perplexity, Gemini, and Copilot to read JavaScript-heavy pages and return the first and last paragraphs. ChatGPT, Claude, and Perplexity failed those JavaScript tests. Gemini and Copilot, which lean on Google and Bing, mostly succeeded.

That field report is the one I keep sending owners. The fetcher reached the URL. The copy it could actually use was whatever survived without a click and without a script. Accordion answers that wait on either one stay out of the citation.

[OpenAI's crawler overview](https://developers.openai.com/api/docs/bots) documents OAI-SearchBot for ChatGPT search, GPTBot for training, and ChatGPT-User for fetches a person triggers. The page does not say those agents tap accordions. I still write pages as if the first HTML is the only document ChatGPT-User will keep, because that's the fetch that happens when a buyer asks ChatGPT to open your URL.

### Collapsed in the browser, present in the HTML

A collapsed accordion can still be honest HTML. The answer is in the file. CSS or a native disclosure widget hides it from the first glance. A person can open it. A crawler that reads HTML can still find the sentences.

That's the setup I want on FAQ blocks, shipping notes, and warranty copy. Keep the tidy closed look if the design needs it. Put the full answer in the HTML anyway.

Native `details` and `summary` elements are the clean version of this. The question is visible. The answer is in the document. Nothing has to be fetched after a tap. A crawler that never clicks can still read the answer text sitting under the summary.

CSS that sets a panel to closed is the same idea, as long as the panel's text was already in the HTML. Hidden from view is a layout choice. Hidden from the document is a citation problem.

### Missing until a click loads it

The expensive failure is the accordion that starts empty. The heading is there. The panel is a shell. A click fires a script, the script fetches or injects the answer, and only then does the sentence exist.

Google already warned about this pattern for lazy-loaded content. [Google's lazy-loading guide, last updated December 10, 2025](https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading), says load methods should not rely on user actions such as scrolling or clicking, because Google Search does not interact with the page.

If Google won't click, ChatGPT won't click either. A Read more button that fetches the rest of the article is the same trap with a friendlier label. The teaser is what the crawler keeps. The rest of the article never arrives.

I see this most on page-builder service pages. The hero is in the HTML. The actual process, price notes, and service cities live in tabs that fill after scripts run. The owner sees a complete page. The crawler sees a brochure cover.

There's a middle case that fools people. The answers sit in a JavaScript bundle, not in the HTML. Google may still find them after rendering. A fetcher that never runs the bundle keeps the empty panels. That's why I search View Source, and I don't stop at the rendered Elements tree after the page has fully loaded.

If the sentence appears in Elements after load and is missing from View Source, the copy is arriving late. Late copy is the citation miss. Move it into the HTML the server sends on the first request.

## Google allows accordions for people and still will not tap them

Google's spam rules and Google's crawl rules are two different documents, and owners mash them together. An accordion can be allowed as a design pattern and still fail as a citation source if the copy never made it into the HTML.

[Google's spam policies, last updated November 23, 2026](https://developers.google.com/search/docs/essentials/spam-policies), define hidden text abuse as placing content on a page solely to manipulate search engines so human visitors cannot easily see it. The same section lists accordion or tabbed content that toggles extra copy as a design pattern that does not violate those policies.

That's permission to use the widget. It isn't a promise that every crawler will open it. Google is saying a closed FAQ accordion isn't spam. Google is not saying a bot will tap it.

[John Mueller, answering on February 11, 2025, as reported by Search Engine Roundtable](https://www.seroundtable.com/google-sees-tabbed-navigation-38874.html), said none of these crawlers click on things to discover DOM elements that load additional content under the same URL. If the tab content is already in the DOM, it could be indexed. He also noted that AI crawlers did not look friendly to JavaScript.

Hold both facts at once. Accordions are legal UX. Click-to-load accordions are still a crawl risk. The first fact keeps you from ripping out every FAQ widget. The second fact keeps you from hiding the only answer a buyer needs.

### Hidden-text spam is a different trick

Spam hiding is white text on a white background, text shoved off-screen, type set to zero opacity, or a link stuffed into one hyphen. The point of that trick is to feed a crawler sentences a person cannot reasonably see.

An accordion is the opposite intent. The person can open it. The heading is visible. The extra copy is one tap away. Google named that pattern as allowed because the visitor can reach it.

The citation failure I'm writing about isn't a spam trick. It's a delivery failure. The visitor can reach the answer. The crawler cannot, because the answer was never in the document the crawler kept.

Don't "fix" a citation miss by dumping extra keyword text into a hidden footer. That walks toward the spam policy. Put the real answer in the real HTML, then let the accordion stay a design choice.

### Google Search does not interact with the page

Google's own lazy-loading page is the cleanest official line I have. Google Search does not interact with your page. No click. No tab switch. No accordion tap. Content that waits on those actions is content Google may never load.

URL Inspection can still show a rendered page after Googlebot runs JavaScript. That's useful for Search. It's a weak stand-in for ChatGPT, Claude, or Perplexity. If Inspection shows the accordion answers and ChatGPT still talks about the headings only, believe ChatGPT.

I still use Inspection. I just don't stop there. The AI check is a separate fetch, with scripts off, plus one paragraph prompt in the engine your buyers actually use.

Google's generative AI guide, last updated December 2, 2026, still says that if you use JavaScript, follow JavaScript SEO best practices, and that Google can process JavaScript content as long as it isn't blocked. That's Google talking about Google. It isn't a promise about every other answer engine.

[Vercel, on December 17, 2024](https://vercel.com/blog/the-rise-of-the-ai-crawler), measured major AI crawlers on its network and reported that OpenAI, Anthropic, Meta, ByteDance, and Perplexity bots fetched pages without rendering JavaScript. Gemini used Googlebot's infrastructure. That study is older than Gabe's October 2026 retest, and the later retest still found ChatGPT, Claude, and Perplexity failing JavaScript-heavy pages.

I don't treat any one log as a permanent spec. Crawlers change. The cheap insurance stays the same. Put the answer in the HTML. Then a crawler that renders and a crawler that doesn't can both quote you.

## Three hide patterns that look the same on a phone

On a phone, three setups look identical. You see a short page, a stack of labels, and a plus icon. In the HTML, those three setups are different documents, and only one of them is safe for a crawler that never clicks.

The first setup is a closed panel whose answer is already in the HTML. The second is a tab row whose inactive panels are already in the HTML. The third is a click that loads the answer from somewhere else. The phone screenshot cannot tell them apart. View Source can.

| Pattern | What the visitor sees | What the first HTML contains | Citation risk |
| --- | --- | --- | --- |
| Closed accordion, answer already in HTML | Headings, plus icons | Full answers under each heading | Low, if a crawler reads HTML |
| Tabs with inactive panels already in HTML | One open tab, other labels | Every tab's copy | Low to medium, depending on extractor |
| Click loads the answer | Same closed labels | Empty shells or teasers | High |
| Read more fetches the rest | Short intro and a button | Intro only | High |

I tell owners to ignore the screenshot for this check. The screenshot is the human page. The HTML is the crawler page. If those two documents disagree on the answer sentences, the crawler wins the citation and you lose it.

### Tabs that swap panels

Product pages love tabs. Description, specs, shipping, reviews. The default tab is open. The other three wait. If all four panels are already in the HTML, a crawler can still find the warranty line. If the other three panels fill only after a click, the crawler keeps the description and misses the shipping window.

That's how a shop gets cited for a product name and still loses the "does it ship to Michigan" question. The answer lived in a tab. The tab never opened for the bot.

Keep the tab design if it helps people scan. Put every panel's copy in the first HTML. Default the most important facts into the open panel as well, so a person and a crawler both see them without hunting.

### Read more buttons that fetch the rest

A Read more button feels harmless because the intro is visible. The intro is rarely the sentence a buyer asked about. The price, the timeline, and the "we serve Traverse City" line often sit below the fold of that button.

If the button only expands HTML that was already there, the crawler can still find those lines. If the button fetches the rest, the crawler keeps the teaser. Teasers don't win citations.

The same trap shows up as Load more on review lists and as accordion FAQs that pull answers from a script after tap. The label changes. The missing HTML stays the same.

Hover panels are a cousin of the same miss. A tooltip can be fine for a short hint. A tooltip that holds the only warranty line is a bad place for a citation. Google's spam policies allow tooltips as UX. They don't make a crawler hover.

If a fact would change a buyer's choice, it belongs in the document, not in a hover, a tab that loads late, or a button that fetches the rest. Keep the widget. Move the fact.

## Can a visitor still open the accordion if the answers stay in the first HTML?

**Yes. Keep the closed accordion for people, and put the full answers in the HTML on first load so a crawler can read them without tapping.** The widget can still open and close. The sentences just cannot wait on that click to exist.

That's the repair I actually ship. I'm not asking you to flatten every page into a wall of text. I'm asking you to stop treating the click as the moment the answer becomes real.

Designers like accordions because a long FAQ looks shorter. Buyers like them because they can jump to one question. Crawlers don't care about the animation. They care whether the answer text is in the file.

### Keep the design, change when the sentences arrive

You can keep the plus icons, the closed default, and the short first screen. Change the build so the answer HTML is present before any script runs. Then the accordion is a view layer, and the document is complete.

If a plugin can only fill panels after a click, replace that plugin or change its setting so the panels render on load. A pretty empty shell is worse than a plain open FAQ, because the empty shell looks finished to you and blank to the crawler.

Put the highest-intent answers in visible copy as well. Hours, city, starting price, and the first "how it works" paragraph shouldn't live only inside a closed panel, even a well-built one. People bounce. Crawlers skim. Both do better when the core facts are already on the page.

### A short repair checklist

- Find every accordion, tab row, and Read more button on the service page.
- View Source and search for one sentence from inside a closed panel.
- If the sentence is missing, the panel is loading late. Fix that before you rewrite the copy.
- Keep the accordion if you want it. Render the answers on load.
- Repeat the check with scripts disabled in the browser.
- Ask ChatGPT to quote the first and last useful paragraph from that URL.

That's the whole loop. If View Source already contains the answers, you can keep the tidy closed look. If View Source doesn't contain them, no amount of schema will put those sentences into an AI citation.

Ask the person who built the page one question. Do the accordion answers exist in the HTML before any click? If they hesitate, open View Source together. The answer is in the file or it isn't.

I also keep the first answer visible above the accordion when the question is the reason the page exists. A service page about furnace repair should show the first repair answer in open copy. The rest of the FAQ can stay closed, as long as those closed answers are still in the HTML.

If the builder can't render answers on load, open the panels by default on the pages that sell the work. A fully open FAQ is less tidy and far more citable than a closed empty shell. You can restyle later. You can't cite a sentence that never arrived.

Print the page to PDF with scripts off if View Source feels noisy. If the PDF still contains the accordion answers, the document is honest. If the PDF is a stack of headings, the crawler is getting the same thin file.

## Schema cannot quote a sentence that never left the server

Structured data labels facts that are already on the page. Unstructured content is the ordinary HTML a person reads. For AI indexing, both only help after the crawler actually received the sentences. A JSON-LD block that describes an FAQ answer the HTML never contained is a label on an empty box.

I keep the full type catalog on the parent page for [schema, structured data, and entity SEO](/blog/schema-structured-data-and-entity-seo-the-technical-core-of-ai-visibility). This spoke only cares about the mismatch. If the visible page and the markup disagree because the visible answer was trapped behind a click, the crawler has neither a clean quote nor a clean label.

[Google's generative AI optimization guide, last updated December 2, 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), says structured data isn't required for generative AI search, and there's no special schema.org markup you need to add. It also says structured data is still worth using for rich-result eligibility. Neither sentence rescues copy that never arrived.

[Google's Organization structured data guide, last updated September 8, 2026](https://developers.google.com/search/docs/appearance/structured-data/organization), says homepage Organization markup can help Google understand administrative details and disambiguate the organization. Some properties can influence visual elements, including which logo shows in Search and in a knowledge panel. That's help with identity. It isn't a switch that prints a Knowledge Panel, and it isn't a pass for accordion answers that never loaded.

### Markup that describes copy the crawler never received

[Google's structured data guidelines, last updated July 10, 2026](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), say not to mark up content that isn't visible to readers of the page. They also list hidden content as one reason a rich result may not show, even when the Rich Results Test looks clean.

An accordion answer a person can open is usually treated as reachable. An answer that exists only in JSON-LD, or only after a click that injects it, is a different animal. The markup is talking about a page the crawler didn't fully get.

I still want the markup. I want it to match HTML a fetcher can read. If the FAQ answers are in the first HTML, mark them up if the type still helps. If the FAQ answers are empty shells, fix the HTML first.

Organization markup on a homepage has the same dependency. The legal name, the URL, and the logo can sit in JSON-LD. The About copy that proves those facts still has to be in the HTML. A tab labeled Our Story that loads the story after a click leaves the entity thin.

### A green Rich Results Test still doesn't open the accordion

A green Rich Results Test means the tool found markup that can enable a rich result. Google still doesn't guarantee that rich result, and the test doesn't tap your accordion for ChatGPT.

The July 10, 2026 guidelines say Google doesn't guarantee that structured data will show up in search results, even if the page is marked up correctly according to the Rich Results Test. One listed reason is content referred to by the structured data being hidden from the user. Another is that the test can miss an error.

I already graded the odds question in [whether schema markup increases AI Overview chances](/blog/does-having-schema-markup-increase-your-chances-of-appearing-in-ai-overv). Google publishes no lift number. A green test is an eligibility check. It isn't an AI Overview switch, and it isn't proof that a click-to-expand answer ever reached a crawler.

Run the test after the HTML is honest. If the test is green and View Source still lacks the FAQ answers, you passed a markup exam on a page the citation still cannot quote.

| What you ran | What a pass actually means | What it does not prove |
| --- | --- | --- |
| View Source search | The answer sentence is in the first HTML | That ChatGPT will cite you tomorrow |
| Scripts-off reload | The copy doesn't depend on a click or a bundle | That Google has recrawled the new HTML |
| Rich Results Test | Markup can enable a supported rich result | That an AI Overview will show |
| URL Inspection | What Google stored or can render | That Perplexity kept the same document |
| ChatGPT quote prompt | What that engine could lift today | That every other engine saw the same HTML |

Use the table in that order. HTML first. Markup second. Engine prompts last. A green test on a page that fails View Source is a false comfort.

## Service pages, product specs, and FAQs fail the same click test

The widget changes by template. The miss stays the same. The sentence a buyer needed was behind a tap, and the crawler never tapped.

I see it on local service pages, product tabs, and FAQ stacks. Each template has a reason the designer hid the copy. None of those reasons matter to a fetcher that keeps the first HTML.

### Local service pages lose the city and the process

A local service page needs the city, the hours, and a plain description of the job. Page builders often put "Our process" and "Service area" into accordions to keep the first screen short. If those panels are empty until click, ChatGPT cannot confirm you serve that town.

The homepage might still mention the brand. The city page is the one that proves the door. Check one location URL with scripts off. If the city name only appears after you expand a panel, the accordion is hiding the local facts.

Keep the short first screen if you want it. Put the city, the hours, and the first process step in visible HTML, then let the longer notes sit in a closed panel whose text is already in the file.

### Product tabs hide shipping and warranty

A product page can show a clean photo and a price, then hide shipping, returns, and warranty in tabs. Those are the lines a buyer asks an AI tool. If the tabs fill after a click, the answer engine recommends a retailer whose shipping line was already in the HTML.

Put the ship window and the return rule in the default view. Keep the extra specs in tabs if the layout needs them, and keep every tab's text in the first HTML.

Ecommerce schema still wants the same facts on the page. Markup that lists a return policy the crawler never saw in HTML is the mismatch Google's guidelines already warn about.

### FAQ stacks that look complete and quote empty

FAQ accordions are the most common version of this miss. The questions are visible. The answers wait. A person taps. A crawler doesn't.

If the answers are in the HTML, a closed FAQ can still be quoted. If the answers load after tap, the crawler keeps a list of questions with no answers. That's a weak citation even when the questions match the prompt.

Write the answer in the HTML under each question. Then close the panel if the design wants a short page. The question list is not the answer.

Blog posts fail this too. Related-question accordions at the bottom of an article often hold the only internal next step. If those answers and links load after a click, the crawler keeps the article and misses the path to the parent page. Put the parent link in open HTML, the way I linked the schema pillar at the top of this post.

A contact block hidden in a tab is the same miss on a service site. The phone number and the city have to be in the first HTML. A pretty closed Contact panel doesn't help a buyer who asked an AI tool who serves their town.

## A weekly raw-HTML check before you call the page done

I run this check on any URL that uses accordions, tabs, or Read more. It takes a few minutes. It catches the miss before a buyer asks ChatGPT and hears a competitor.

Do it on the live URL, not on a staging preview that already has every panel open. Crawlers hit the live document.

### The five-minute live check

1. Open the live URL in a private window so old clicks and cookies don't help you.
2. View Source. Search for one sentence that lives inside a closed accordion.
3. Disable JavaScript and reload. Confirm the same sentence is still there.
4. Paste the URL into ChatGPT or Perplexity and ask for the first and last useful paragraphs.
5. If the engine returns headings only, the panels are still hiding the copy.

Search Console URL Inspection is the Google half of the check. Use it to see the rendered HTML Google stored. Then still do the scripts-off check, because ChatGPT is not Googlebot.

If Inspection shows the answers and ChatGPT doesn't, the accordion HTML may be arriving only after Google's renderer runs. Put those sentences in the first HTML anyway. That's the document the weaker fetchers keep.

### What to leave alone after the check

Leave the accordion design alone if the answers are already in the HTML. Leave Organization markup alone if it already matches the homepage. Leave a working FAQ closed if people like the short page.

Don't rebuild the whole site to chase this. Don't rip out every tab. Don't add a second schema type to paper over missing sentences. Fix the HTML on the URLs that actually sell the work.

| Check | Pass | Fail |
| --- | --- | --- |
| View Source contains the accordion answer | Crawler can quote it | Answer loads after click |
| Scripts-off reload still shows the answer | First HTML is honest | Copy depends on JavaScript |
| ChatGPT can quote a useful paragraph | Citation has something to lift | Engine returns headings or chrome |
| Markup matches the HTML a person can open | Labels and page agree | JSON-LD describes missing copy |
| City, hours, and price sit in visible HTML | Buyer facts aren't buried | Core facts live only in closed panels |

Run that table on the homepage, one service URL, one product URL, and one FAQ URL. Those four templates catch most accordion misses on a small business site. If one of them fails View Source, fix that template before you write another page in the same builder.

Recheck after a plugin update. Accordion plugins change defaults. A page that passed last month can start loading answers on click after a quiet update. The weekly check is how you catch that before ChatGPT starts quoting the empty panels.

Keep a one-line note of the sentence you searched for on each URL. Next week, search the same sentence. If it vanished from View Source, the template changed under you. That's a faster alarm than waiting for a citation to disappear.

## Frequently Asked Questions

### What is the difference between on-page structured data and entity authority?

**On-page structured data is the labeled facts on your own URL, and entity authority is whether the rest of the web still treats you as one company.** Markup can name the business on Tuesday. Directories, profiles, and other sites move slower. If the About copy that proves those facts is trapped in a click-to-load tab, the crawler gets a thin page even when the JSON-LD looks complete.

I keep the full identity work on the schema parent. This spoke only asks whether the sentences those labels describe actually arrived in the HTML. A clean Organization block on a homepage whose story loads after a click is still a thin citation.

### What does a structured data manual action do to my rankings?

**A structured data manual action drops rich-result eligibility, and Google's guidelines say it doesn't change how the page ranks in ordinary web search.** The [structured data guidelines, last updated July 10, 2026](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), spell that out. Check the Manual Actions report in Search Console if a rich result disappears.

An accordion that hides copy is a separate crawl problem. Fix the HTML even if no manual action is on the property. A page can keep ranking in blue links and still lose the AI quote if the answers never reached the fetcher.

### Should I keep structured data if it does not raise AI Overview odds?

**Yes, keep structured data when you want the rich result that type is documented for, and the block matches HTML a crawler can read.** Google's December 2, 2026 generative AI guide says structured data isn't required for generative AI search, and it's still useful for rich-result eligibility.

I don't keep markup as an Overview bet. I also don't strip it just because an accordion was the real miss. Fix the hidden answers, then keep honest markup on the same page.

### How does structured data help AI understand my website?

**Structured data helps by labeling people, products, and FAQs in a vocabulary machines already know, after the page HTML already contains those facts.** Unstructured content is the ordinary copy a person reads. Labels without that copy are empty. Copy without labels can still be quoted if the sentences are in the first HTML.

For accordion pages, get the answers into the document first. Then let the markup describe what a crawler can actually see. That's the difference that matters for indexing. The label is useful. The sentence is what gets quoted.

### How do statistics and data in content affect AI citation rates?

**A dated number on a crawlable page is easier to cite than a vague claim, and a number trapped behind a click-to-expand panel often never gets cited at all.** Answer engines lift sentences they actually received. If your survey result, price band, or turnaround time lives inside a closed panel that fills after tap, the engine cannot quote it.

Put the number in the first HTML, name the source, and keep the accordion as a view choice. I don't invent a citation-rate percentage Google hasn't published. A real number in hidden HTML is still a number the crawler never got.

### Does having structured data help me appear in AI Overviews?

**Structured data can help Google understand a page, and Google still says it isn't required for AI Overviews or AI Mode.** The December 2, 2026 generative AI guide says there's no special schema.org markup you need to add. Organization markup can help Google disambiguate a brand.

It doesn't force an Overview, and it doesn't open a closed accordion for any crawler. Get the page indexed, keep the answers in HTML, and treat markup as a label on that honest page.

### Can the same content rank in both Google traditional results and AI answers?

**Yes. The same URL can rank in ordinary Google results and also get cited in an AI answer, as long as the page is crawlable and the useful sentences are actually in the document.** Google's generative AI features still pull from the Search index. ChatGPT and Perplexity fetch pages on their own.

A page that ranks because Google rendered the accordion can still go quiet in ChatGPT if that fetch never received the answers. Write one honest HTML document that both paths can read.

### What are the most important structured data types for ecommerce AI visibility?

**For a shop, Product, Offer, Organization, and Breadcrumb markup matter most, and they only help when price, availability, and shipping facts already sit in the page HTML.** Product tabs that load specs after a click leave those types describing a page the crawler only half received.

Put the ship window and return rule in the default view. Then mark up the same facts. Extra types on empty tabs don't raise citation odds.

### How do I add schema markup to my website without a developer?

**Most site platforms can add JSON-LD through a plugin or a theme setting, and you still have to check that the matching sentences are in the HTML a crawler receives.** Paste isn't the hard part. Matching is. If a plugin writes FAQ markup while the accordion answers load after a click, the labels and the fetch disagree.

Add the markup, run the Rich Results Test, then View Source for one answer sentence. If that sentence is missing, fix the accordion before you add another type. A second plugin won't put missing answers into the first HTML.

## Get the Weekly AI Visibility Notes

I send one email a week with one practical AI visibility check, one crawl fix, or one content pattern from the work I run at Spurlock Studios LLC. No recycled news roundups, just the next thing you can test on a live URL.

You can join the list on the [contact page](/contact), and every new post also publishes directly to the [site feed](/feed.xml).

I'm William Spurlock, founder of Spurlock Studios LLC, and I work as an AI Systems Architect and Fractional AI CTO. If you want the next first-HTML check in your inbox, sign up on that page.
