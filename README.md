# [agentsandagency.com](https://agentsandagency.com)

A small static site. No build step, no framework, no hosting bill. It runs on GitHub Pages.

## Pages

- `index.html` : home. Hero with rotating quotes and four proof points, the selected-writing slider, the Legacy Project, and four ways in.
- `writing.html` : the four Substack essays with a line from each, the Kauffman-era archive with quotes, and earlier journalism.
- `ideas.html` : nine ideas from the writing, each with an illustration, a short version, a quote, and a source. Linked from the home page, Writing, About, and every footer.
- `research.html` : the research network, scholars funded, papers that acknowledge the work, initiatives, and events.
- `media.html` : the keynote video, photos, more videos (they play on the page), and the podcast.
- `lab.html` : the Lab. Four prototype cards (interactive essays, the Atlas, the jobs list, this website), a Playground teaser, and the Kitchen.
- `essays/` : full text of the four Substack essays. Each page's canonical points to Substack, the original.
- `playground.html` : the Playground. The four browser games.
- `jobs.html` : Jobs that didn't exist in 2022. Plain HTML cards, so crawlers can read them, with filter buttons on top.
- `interactive.html` : Three essays as interactive figures, and the site's one agent. Linked from the Lab.
- `about.html` : bio, facts, what I'm working on now, and the contact section with bios to copy and headshots to download.
- `agents.html` : a page for AI agents researching me. `llms.txt` has the same facts in plain text. Both are linked from the footer.
- `404.html` : GitHub Pages shows this for broken links.
- `chains-and-chaos/`, `herd-mentality/`, `grove/`, `directorate.html`, `atlas.html` : the games and the Atlas. Each is self-contained. `chains-and-chaos/og.jpg` is that game's share image.

## Shared files

- `assets/site.css` : all styles for the main pages. Fonts are Montserrat (headings) and Instrument Sans (text), served from `assets/fonts/`. Colors are set at the top under `:root`. Blue marks AI, green marks people, gold is for highlights.
- `assets/site.js` : menu, scroll reveals, count-ups, inline video, copy buttons, the writing slider, the portrait quotes, and the agent used on the interactive essays page. Pages load both files with `?v=1227` on the end. After a big change to either one, raise that number on every page so returning visitors get the new version right away.
- `assets/figs.js` : the interactive figures and the toy model behind Fig. 2. Loaded on `interactive.html` only.
- `assets/img/` : web-sized photos and the exhibit screenshots.
- `assets/og/` : the preview images that show up when someone shares a link. `home.jpg` is the default. Each essay and the ideas page has its own.

## The rotating writing feature

The home page cycles through eleven pieces, one quote each, every eight seconds. It pauses on keyboard focus, off screen, and with its pause button, and it stays still for visitors who turn off motion in their system settings.

To change a slide, edit its `<article class="slide">` block in `index.html`: the outlet and date, the quote, the title and link, and the one-line note. Every quote is verbatim from the piece. Keep it that way. If you add or remove a slide, add or remove its matching `<button class="rseg">` in the bar below the slides and update the count.

## The agent

The agent only runs on `interactive.html`. It offers to do things the visitor didn't ask for, like running Fig. 1. The visitor accepts or declines. It never acts without a click, each offer shows at most once per visit, and the switch at the top of that page turns it off.

The offers live in a short `<script>` near the bottom of `interactive.html` that calls `AA.agent.when({...})`. To change a message, edit its `msg` text. To remove one, delete its `AA.agent.when(...)` block.

## How to update the site

Edit on github.com (open the file, click the pencil icon, commit). The live site updates in a minute or two.

- **Add an essay:** in `writing.html`, copy one `<a class="essay">` block, paste it first, and change the link, number, date, title, subtitle, and quote. The cover art is an inline SVG. Copy one of the four and change its colors. Consider adding it to the home page rotator too, and to the essay list in `llms.txt`. For a page in `essays/`, copy an existing one, keep the `../` at the front of every link, and make a 1200 by 630 share image for `assets/og/`.
- **Add a video:** in `media.html`, copy one `<a class="video">` block. Replace the YouTube ID in the link, the `data-yt` attribute, and the thumbnail URL (`https://i.ytimg.com/vi/ID/hqdefault.jpg`).
- **Add an acknowledgment:** in `research.html`, add a row to "The rest of the record," or copy an `<a class="paper">` block to feature it. Then raise the count (28 now) on the home page, `research.html`, `agents.html`, and `llms.txt`. Count only papers, articles, and reports that thank, quote, or cite you. Events go under "Ninety-plus events."
- **Change an idea:** the same nine appear in `ideas.html`, `agents.html`, and `llms.txt`.
- **Add an entry to the jobs list:** in `jobs.html`, copy one `<div class="lcard">` block and edit the title, the description, and the "why" line. Set `data-cap` and the label inside it to the same value, one of CONTEXT, AGENCY, GENERALITY, CODE, COST, MULTIMODAL. The count updates itself.
- **Change the header or footer:** they are repeated in each main page, so make the same edit in every page that has them: index, writing, ideas, research, media, lab, playground, jobs, interactive, about, agents, 404, and the four in `essays/`.
- **Change the About page bio or links:** also update `dateModified` in the structured data near the top of `about.html`. Use a full date and time with an offset, like `2026-11-04T10:21:22-06:00`. Central time is `-06:00` in winter and `-05:00` in summer. A date alone, like `2026-11-04`, triggers an "Invalid datetime value" warning in Search Console.
- **Change the email address:** it isn't written in any page. It lives in `assets/site.js` under "Email on request," and shows only when a visitor clicks "Show the address" on the About page.
- **CV:** upload a new `cv.pdf` to the repo root.

Or paste any file into Claude and ask for the change.

## Search engines

After every push to `main`, the workflow in `.github/workflows/indexnow.yml` waits two minutes for GitHub Pages to publish, then tells IndexNow which pages changed. Bing runs IndexNow, and the engines that take part share submissions. Google doesn't use it, so Search Console covers Google.

- The key file `46569b828d3a91191af6266770ae6a0a.txt` at the root proves the site is yours. Leave it there.
- To resubmit every page in the sitemap, open the Actions tab on GitHub, pick "Notify search engines," and click "Run workflow."
- To turn it off, delete `.github/workflows/indexnow.yml`.

## Domain

DNS is at Spaceship: four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a CNAME for `www` pointing to `derekozkal.github.io`. The `CNAME` file in this repo tells GitHub Pages to serve the custom domain. Leave it there.
