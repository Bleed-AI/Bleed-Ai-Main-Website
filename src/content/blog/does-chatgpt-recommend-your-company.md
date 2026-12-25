---
title: "Does ChatGPT Recommend Your Company? How to Check, and How to Fix It"
excerpt: "Asking ChatGPT once tells you almost nothing. Here is a check that takes an hour or two, with a tool that writes the questions for you, a real filled-in example, and what to do about each result."
metaTitle: "Does ChatGPT Recommend Your Company? Check and Fix It"
metaDescription: "Write five questions the way a buyer would, ask four assistants three times each, and read the result. With a free question builder and a real example."
keywords:
  - does chatgpt recommend my company
  - how to get recommended by chatgpt
  - ai search visibility
  - chatgpt recommendations b2b
  - how to show up in chatgpt answers
  - ai search for b2b companies
banner: "/images/blog/does-chatgpt-recommend-your-company.png"
date: "2026-10-31"
updated: "2026-12-23"
author: "Taha Anwar"
noindex: false
faqs:
  - question: "How do I find out if ChatGPT recommends my company?"
    answer: "Write five questions the way a buyer would ask them before they know you exist, without your name in them. Ask each one three times in ChatGPT, Claude, Perplexity and Google's AI, in a temporary chat, and write down every company that gets recommended. That is 60 answers and an hour or two. One question asked once tells you very little, because the names change from one try to the next."
  - question: "Why does ChatGPT recommend my competitors and not me?"
    answer: "Usually because the pages it finds for that question name them and don't name you. In a University of Toronto paper from October 2026, on 55 questions about one kind of B2B software, the odds of ChatGPT naming a vendor were about 40 times higher when it cited somebody else's page that named them. The second common reason is that it can't open your site at all."
  - question: "Can I pay to be recommended by ChatGPT?"
    answer: "No. You can buy an ad below the answer, not a place inside it. OpenAI has shown ads to Free and Go users since February 2026, labelled as sponsored, and says they do not influence the answers. Since November 2026 a company can also claim its business in ChatGPT, which OpenAI doesn't say affects who gets recommended."
  - question: "How long does it take to get recommended by AI assistants?"
    answer: "Months, and nobody can promise you a date. If a crawler was blocked, OpenAI says a change to robots.txt registers in about 24 hours, which only makes you eligible. The rest depends on other people writing about you. The pages ChatGPT cites do change a lot from one month to the next, so a no today isn't permanent."
  - question: "Does blocking GPTBot stop ChatGPT from recommending me?"
    answer: "Not directly. GPTBot collects pages for training. The crawler that decides whether you can appear in ChatGPT's search answers is OAI-SearchBot, and OpenAI says sites that opt out of it will not be shown there."
  - question: "Do llms.txt, schema markup or FAQ blocks get me cited?"
    answer: "There's no good evidence that they do. Google says it ignores llms.txt and that no special markup is needed. Microsoft does recommend schema. A large study that compared pages on the same website found that FAQ blocks and structured data made no difference."
  - question: "Is a small company at a disadvantage in AI answers?"
    answer: "Against big known brands on a broad question, yes. In a narrow market much less so. In the Toronto paper's part on small B2B vendors, how strong a website was made no difference to how often its pages were cited, and being named on other people's pages went with being named in the answer."
---

**The short version:** write five questions the way a buyer would ask them, put each one to ChatGPT, Claude, Perplexity and Google's AI three times, and count how often you're recommended. That's 60 answers and an hour or two. Asking once tells you almost nothing, because the names change from one try to the next.

"It recommended 5 competitors. Mine wasn't on the list." That's [a solo founder on Indie Hackers](https://www.indiehackers.com/post/i-asked-chatgpt-to-recommend-my-product-it-had-no-idea-it-existed-f30e86f4f5) in April 2026, and most founders who try it have the same evening.

The trouble is what they do next. They've asked once, on one assistant, in their own words and not a buyer's, and now they're either crushed or relieved. Both are too early. When we asked the same agency question 12 times across four assistants in December 2026, [32 different companies got recommended](/blog/ai-search-citation-study-2026/). Any single one of those answers would have told us something untrue.

## Write the questions a buyer would ask

A buyer doesn't type your company name. They describe their problem, their size and what they've already tried. [Semrush asked 519 people in US companies](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/) who use AI at work how they research vendors with it. 61% describe their own situation, and 45% add limits like a budget. Fill these in and you'll have five.

<div data-site-only="1" class="not-prose" style="margin:1.5rem 0;padding:1.25rem;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface-elevated)" oninput="var d=this,g=function(k){var e=d.querySelector('[data-k='+k+']');return (e.value.trim()||e.placeholder).replace(/[.?!\s]+$/,'')},w=g('what'),o=g('who'),p=g('pain'),r=g('rival'),q=['We\u2019re '+o+'. Which '+w+' would you recommend?','We\u2019re '+o+' and '+p+'. What should we do about it?','What\u2019s the best alternative to '+r+' for '+o+'?','What does '+(/(agency|firm|company|service|consultant|tool|app|platform|provider|system|coach|lawyer|accountant|supplier|studio|developer|designer)$/i.test(w)?'a good ':'good ')+w+' cost for '+o+', and which ones are fair on price?','We tried '+r+' and it didn\u2019t work out. Who should we use instead? We\u2019re '+o+'.'];d.querySelectorAll('li').forEach(function(l,i){l.textContent=q[i]})"><div style="display:grid;gap:0.9rem;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))"><label style="font-size:0.9rem;font-weight:600;color:var(--text-primary)">What do you sell, in a buyer's words?<input data-k="what" type="text" placeholder="cold email agency" style="display:block;width:100%;margin-top:0.4rem;padding:0.65rem 0.75rem;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-primary,transparent);color:var(--text-primary);font-size:1rem;font-weight:400"></label><label style="font-size:0.9rem;font-weight:600;color:var(--text-primary)">Who's asking?<input data-k="who" type="text" placeholder="a 12 person software company" style="display:block;width:100%;margin-top:0.4rem;padding:0.65rem 0.75rem;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-primary,transparent);color:var(--text-primary);font-size:1rem;font-weight:400"></label><label style="font-size:0.9rem;font-weight:600;color:var(--text-primary)">What's gone wrong, in their words?<input data-k="pain" type="text" placeholder="our cold emails keep going to spam" style="display:block;width:100%;margin-top:0.4rem;padding:0.65rem 0.75rem;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-primary,transparent);color:var(--text-primary);font-size:1rem;font-weight:400"></label><label style="font-size:0.9rem;font-weight:600;color:var(--text-primary)">What might they have tried before you?<input data-k="rival" type="text" placeholder="hiring a salesperson" style="display:block;width:100%;margin-top:0.4rem;padding:0.65rem 0.75rem;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-primary,transparent);color:var(--text-primary);font-size:1rem;font-weight:400"></label></div><ol style="margin:1.1rem 0 0.9rem;padding-left:1.3rem;list-style:decimal;color:var(--text-primary);line-height:1.6;font-size:1rem"><li style="margin-bottom:0.45rem">We’re a 12 person software company. Which cold email agency would you recommend?</li><li style="margin-bottom:0.45rem">We’re a 12 person software company and our cold emails keep going to spam. What should we do about it?</li><li style="margin-bottom:0.45rem">What’s the best alternative to hiring a salesperson for a 12 person software company?</li><li style="margin-bottom:0.45rem">What does a good cold email agency cost for a 12 person software company, and which ones are fair on price?</li><li>We tried hiring a salesperson and it didn’t work out. Who should we use instead? We’re a 12 person software company.</li></ol><button type="button" style="padding:0.6rem 1.1rem;border-radius:6px;border:0;background:#C4161C;color:#fff;font-weight:600;font-size:0.95rem;cursor:pointer" onclick="var b=this,t=[].map.call(b.parentNode.querySelectorAll('li'),function(l){return l.textContent}).join('\n');navigator.clipboard.writeText(t).then(function(){b.textContent='Copied'},function(){b.textContent='Select the text to copy it'});setTimeout(function(){b.textContent='Copy all five'},2500)">Copy all five</button></div>

Change any that sound odd. The best ones come out of your own sales calls, from the sentence a customer said just before they told you what they'd been looking for.

Leave out the huge ones, like "best CRM". Those belong to the giants and will stay that way.

## Ask three times, on four assistants

Put each question to ChatGPT, Claude, Perplexity and Google's AI, three times each. Use a temporary chat, or a window where you're logged out, so it can't be polite to you about your own company. Five questions, four assistants, three tries: 60 answers. Three is the least that tells you anything. If your buyers mostly use one assistant, ask that one [ten times](/blog/chatgpt-same-question-different-answers/). Then one more, with your name in it: "What does [your company] do, and who is it for?"

Then write down who was recommended. This is one question from our own check, filled in. (We ask through developer access and not the apps, so your screen can show something else.)

![A filled-in check of one question asked three times on four assistants. Sales.co was recommended in all nine answers from ChatGPT, Claude and Perplexity and in none of Google's three. OutreachBloom and Belkins were in seven of twelve, SalesBread in six, OneAway in four, Martal in three.](/images/blog/ai-check-filled-in.webp)

Look at the top row. Ask ChatGPT, Claude or Perplexity, and you'd say Sales.co owns this question, nine out of nine. Ask Google, and it doesn't exist. Martal is the other way round. If you'd only checked the assistant on your own phone, you'd have drawn the wrong conclusion about both.

While you're there, note two more things. **Copy the sentence** it uses to describe you, if you're in it. And **open the pages it links to**. Those pages are where your competitors got in, and you'll need the list in a minute. (It read many more than it shows you. We counted [what ChatGPT pulls up and what it shows](/blog/what-sources-does-chatgpt-use/).)

## What your result means

| What you see | What it means | What I'd do first |
|---|---|---|
| The same few names every time, and not you | The broad question is taken | Ask a narrower one, with a trade or a city in it. [That's where small companies get in](/blog/how-small-companies-get-recommended-by-chatgpt/) |
| Different names every time, and not you | Nobody has won it yet | Get onto the pages it links to, soon |
| Ask about you by name and it doesn't know you, or gets you wrong | It can't open your site, or your site never says it plainly | [Check the crawlers](/blog/does-chatgpt-read-your-website/), then rewrite the top of your home page |
| You're on some assistants and missing on others | They don't read the same pages | Compare the links under both answers |
| You're in most answers | You're doing well | Check how it describes you, then look again next month |

The first two look the same if you only ask once. We've written up [how to tell them apart](/blog/chatgpt-same-question-different-answers/), with a CRM question where nothing moved in 40 tries.

## Why ChatGPT recommends your competitors and not you

An assistant that needs something current searches the web, opens some pages and writes an answer from them. So most of the time you're missing because the pages it opened don't mention you.

The best evidence we've found is [a University of Toronto paper](https://arxiv.org/abs/2610.15033) from October 2026. One part of it is close to home: small companies selling software to other businesses, in one niche, proposal software. They put 55 questions to three assistants every day for 90 days, which makes 14,850 answers. When ChatGPT cited somebody else's page that named a vendor, the odds that the answer named them too were 39.7 times higher. How strong a website was made no difference to how often its pages were cited. It's early work on one small corner of the market, and two things happening together doesn't prove that one causes the other. I'd still spend my first month on it.

They also don't look in the same places:

| Assistant | Where it searches |
|---|---|
| ChatGPT | Its own index, plus outside search providers. [OpenAI's help page](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) names Microsoft and Shopify |
| Claude | Brave is [its listed web search supplier](https://trust.anthropic.com/subprocessors), and it has a search crawler of its own |
| Perplexity | Its own crawler |
| Google's AI | Google's index |

So a good place in Google covers one of the four at best. Even there, 93% of the pages Google's Gemini cited in the Toronto paper weren't in Google's top 50 for any of the searches Gemini ran.

## What I'd fix, in this order

**1. The door.** Some sites turn AI crawlers away without anybody there knowing. OpenAI says a site that opts out of its search crawler [will not be shown in ChatGPT search answers](https://developers.openai.com/api/docs/bots). [This free check](/blog/does-chatgpt-read-your-website/) takes a minute. OpenAI says a change registers in about a day. It makes you eligible, and the rest of this list is still to do.

**2. The top of your home page.** Say what you do, who for, what it costs and who it isn't for, in sentences a stranger could repeat. In that Semrush survey 53% said they notice a company in an AI answer because it matches their exact case, and 7% because they already knew the name.

**3. Other people's pages.** Take the links you saved. If three of them are "best X" lists, write to whoever keeps them and give them something true they can check. If they're marketplaces or review sites, finish your listing and ask two happy customers for a review. Trade directories and partner pages count as well. Some companies keep a list of others in a trade near their own. OneGTM, a [GTM engineering agency](https://getaob.com/gtm-engineering-agency), keeps [a list of ghostwriting agencies](https://getaob.com/ghostwriting-agencies), and an assistant that opens it learns every name on it. Ask whoever keeps a list like that near your trade.

**4. One page for each question.** Put the question in the title and the answer in the first lines. The Toronto paper found that pages whose title and paragraphs match the question get cited more. Use a number only you have, if you've got one.

**5. Three free things.** Look in your website statistics for visits from chatgpt.com. If there are any, somebody has already been sent your way, and the page they came in on tells you what for. Since 10 November 2026 you can [claim your business in ChatGPT](https://openai.com/index/introducing-businesses-chatgpt/) and correct what it knows about you. OpenAI doesn't say it helps you get recommended. And Bing's webmaster tools now have [a report on where its AI answers cite you](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/). It covers Microsoft's Copilot, not ChatGPT as far as we know.

## What I wouldn't pay for

I wouldn't pay for an llms.txt file. Google says [it ignores them](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). I wouldn't pay for FAQ markup either. Google stopped showing it in May 2026, and when the Toronto paper compared pages on the same website, FAQ blocks and structured data made no difference. We still write FAQs, because people read them. Microsoft does recommend structured data, so if your site already has it, leave it alone.

And don't pay anybody who promises you'll be recommended by a certain date. They don't control it.

## How long it takes to get recommended

Getting onto other people's pages takes as long as those people take to answer, so count in months. What helps is how much the sources move. The Toronto researchers compared which pages of a website ChatGPT picked in one fortnight with what it picked ten weeks later, and only 14% of the pattern carried over. You'll get another chance, and so will everyone else.

Run the same questions, in the same words, once a month. [Our own check runs every month too](/blog/ai-search-citation-study-2026/), and it's the only way I'd trust that something moved.

## When I'd skip all this

If you sell to fifty companies and could write down their names, call them. If your work comes from people who already know you, spend the time on lunch with one of them. In [G2's 2026 survey](https://learn.g2.com/g2-2026-ai-search-insight-report) 51% of software buyers said they now start with an AI chatbot more often than with Google, but that's software, G2 has something to sell here, and 80% of the same people still use Google somewhere on the way.

For anyone selling something people look up before they buy, I'd do the check this week.

If you'd rather not, [we'll run it for you, free](/get-recommended-by-ai/): your buyers' questions on all four assistants, who they name, and which pages they got it from. If you're missing we'll say so, and you can fix it without us.
