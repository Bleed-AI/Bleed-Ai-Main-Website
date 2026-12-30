import { getPost } from "@/lib/blog";

/** The article we open on the page: one of our own, live since 23 December 2026. */
export const ARTICLE = { slug: "does-chatgpt-read-your-website", href: "/blog/does-chatgpt-read-your-website/" };

/** What the four margin notes point at. Each one must be found in the article, or the note is left out. */
const MARKS: [number, string][] = [
  [1, "ChatGPT can use your pages in its search only if your site lets it in twice: once in a small file called robots.txt, and once at your firewall."],
  [3, "364 ordinary B2B sites: who turns away an AI search crawler"],
  [4, "That 8% is our best estimate and it could be off in both directions."],
];

export async function openArticle() {
  const post = await getPost(ARTICLE.slug);
  let html = post.html;
  // The working checker loads its own script on the live article. Here it is a door to it.
  const a = html.indexOf('<div id="crawler-check"'), end = "</script>", b = html.indexOf(end, a);
  if (a > -1 && b > a)
    html = `${html.slice(0, a)}<a class="ib-check" data-n="2" href="${ARTICLE.href}#crawler-check"><b>Can the AI crawlers open your site?</b><span>yourcompany.com</span><em>Check it on the live page</em></a>${html.slice(b + end.length)}`;
  for (const [n, t] of MARKS) html = html.replace(t, `<mark data-n="${n}">${t}</mark>`);
  // one h1 and a clean outline on the page that borrows it
  html = html.replace(/<(\/?)h([23])\b/g, (_m, s, l) => `<${s}h${+l + 1}`).replace(/<h([34]) id="[^"]*"/g, "<h$1");
  return { title: post.title, excerpt: post.excerpt, author: post.author, date: post.date, html };
}
