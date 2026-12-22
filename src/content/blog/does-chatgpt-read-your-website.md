---
title: "Does ChatGPT Read Your Website? Check Every AI Crawler in One Go"
excerpt: "Before an assistant can quote you, its crawler has to be able to open your pages. Here are the bots that matter, what each one does, a free check for your site, and what we found on 200 sites AI already cites."
metaTitle: "Does ChatGPT Read Your Website? Free AI Crawler Check (2026)"
metaDescription: "Check whether OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot and Googlebot can read your site. Free tool, the official rules for each bot, and data from 200 cited sites."
keywords:
  - does chatgpt read my website
  - ai crawler checker
  - oai-searchbot robots.txt
  - block or allow gptbot
  - claudebot robots.txt
banner: "/images/blog/does-chatgpt-read-your-website.png"
date: "2026-12-23"
author: "Taha Anwar"
noindex: false
faqs:
  - question: "Which crawler does ChatGPT search use?"
    answer: "OAI-SearchBot. OpenAI's documentation says sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though they can still appear as navigational links. GPTBot is a different bot, used for training."
  - question: "Can I block AI training and still appear in AI search?"
    answer: "Yes. Each company uses separate names for separate jobs. You can disallow GPTBot and ClaudeBot (training) while allowing OAI-SearchBot and Claude-SearchBot (search)."
  - question: "How long does a robots.txt change take?"
    answer: "OpenAI says it can take about 24 hours from a robots.txt update for its search systems to adjust."
  - question: "Does allowing the crawlers get my company recommended?"
    answer: "No. It only makes you readable. In our survey nearly every cited site allowed the crawlers, and so do plenty of sites that are never named."
---

**The short answer.** ChatGPT search can use your pages if OpenAI's search crawler, called OAI-SearchBot, is allowed in your robots.txt file and your server or firewall does not turn it away. Claude and Perplexity have their own crawlers with the same two gates.

<div data-widget="crawler-checker"></div>

## The two gates

**Gate 1 is robots.txt.** It is a small text file at yoursite.com/robots.txt that tells crawlers what they may open. It is a request that well-behaved crawlers follow.

**Gate 2 is your server or firewall.** A security service in front of your site can refuse a bot whatever robots.txt says. You will not see this by reading the file.

The check above looks at both.

## Which bot does what

Each company uses different names for different jobs. Blocking one does not block the others.

<div style="overflow-x:auto">

| Bot | Company | What it is for |
|---|---|---|
| OAI-SearchBot | OpenAI | Showing sites in ChatGPT search |
| GPTBot | OpenAI | Collecting content that may be used to train models |
| ChatGPT-User | OpenAI | Opening a page because a person asked |
| Claude-SearchBot | Anthropic | Improving Claude's search results |
| ClaudeBot | Anthropic | Collecting content that could be used for training |
| Claude-User | Anthropic | Opening a page because a person asked Claude |
| PerplexityBot | Perplexity | Showing and linking sites in Perplexity search |
| Perplexity-User | Perplexity | Opening a page because a person asked |
| Googlebot | Google | Google's search index |
| Bingbot | Microsoft | Bing's search index |

</div>

What the companies say, in their own words:

- **OpenAI:** "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though can still appear as navigational links." It also says that for ChatGPT-User, "robots.txt rules may not apply", because a person started the visit. ([OpenAI's bot page](https://developers.openai.com/api/docs/bots))
- **Anthropic:** disabling Claude-SearchBot "prevents our system from indexing your content for search optimization, which may reduce your site's visibility and accuracy in user search results." ([Anthropic's bot page](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler))
- **Perplexity:** PerplexityBot "is designed to surface and link websites in search results on Perplexity." Of Perplexity-User it says this fetcher "generally ignores robots.txt rules." ([Perplexity's crawler page](https://docs.perplexity.ai/guides/bots))
- **Google:** Google-Extended is not a separate crawler. It "doesn't have a separate HTTP request user agent string"; it is a name you can use in robots.txt as a control. ([Google's crawler list](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers))

## Allow search, block training, if that is what you want

This robots.txt keeps you in AI search while asking the training crawlers to stay out:

```
User-agent: GPTBot
User-agent: ClaudeBot
Disallow: /

User-agent: *
Allow: /
```

Whether to block training is your call. It does not change whether the search bots can read you.

## If you use Cloudflare

Many sites sit behind Cloudflare, and it has its own switches for AI bots. In July 2025 Cloudflare [announced](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) it was changing its default to block AI crawlers unless they pay. Its [documentation today](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) says new domains allow Search, Agents and Training by default. Both are worth knowing, because your site may have been set up under either. Look in Security, then Settings, then the AI crawler and agent access policies. The same page warns that blocking Training also applies to crawlers that do both search and training.

## What we found on 200 sites that AI uses as sources

We took the 200 sites that turned up as a source in the most answers in our [December AI search study](/blog/ai-search-citation-study-2026/) (20 buyer questions, 4 assistants, 3 readings each) and ran the same check on each on 22 December 2026.

- We could read the robots.txt rules of 186.
- **179 of them shut out none of the OpenAI, Anthropic or Perplexity bots.**
- 5 shut out at least one of the search bots. 7 shut out at least one AI bot of any kind.
- ClaudeBot was blocked most often (7 sites), then GPTBot and Claude-User (5 each). OAI-SearchBot was blocked by 1.
- 171 sites served our normal browser visit. Of those, 9 refused our test visit as GPTBot and 3 refused it as OAI-SearchBot.

Two things are worth reading carefully.

**A refused test visit is not proof.** Wikipedia refused our test visit under Googlebot's name. It certainly lets Google in. Firewalls often check that a bot comes from the company's own addresses, and our server is not one of them.

**Being blocked did not always mean being absent.** Reddit's robots.txt shuts out every bot on our list, and Reddit still turned up among the sources of 76 of those 240 answers (counting every page ChatGPT's search pulled up, not only links in the answer). We do not know by which route, so do not copy that and expect the same.

One limit of this survey: we only looked at sites that were already turning up, so it cannot tell you what blocking costs. It tells you that open is the normal state of a cited site, and that a block on your side puts you in a small minority.

## If something is red

1. Open yoursite.com/robots.txt and look for the bot's name, or a `Disallow: /` under `User-agent: *`.
2. Change the rule, or ask whoever runs your site to.
3. For an amber refusal, ask them to check the firewall or bot protection, and to allow the company's published addresses (OpenAI and Perplexity publish lists).
4. Run the check again. OpenAI says to allow about 24 hours for its search to catch up.

## Then the harder part

Being readable gets you to the starting line. What gets you named is having pages that answer the buyer's question plainly, and being on the lists and threads the assistants already read. We measured that part in [the study](/blog/ai-search-citation-study-2026/), and there is a simple way to test your own name in [does ChatGPT recommend your company](/blog/does-chatgpt-recommend-your-company/).
