# [agentsandagency.com](https://agentsandagency.com)

A small static site. No build step, no framework, no hosting bill. It runs on GitHub Pages.

## Pages

- `index.html` : home. The introduction with rotating quotes, speaking and training, the selected-writing slider, the Legacy Project, and research.
- `speaking.html` : AI training, panels, talks, and interviews, then recordings and a list of past events.
- `contact.html` : five buttons that each open an email to me with a few questions filled in.
- `writing.html` : the four Substack essays, my Kauffman writing with a quote from each piece, and earlier journalism.
- `ideas.html` : short versions of six pieces. The footer calls it "Essay summaries."
- `research.html` : scholars funded, papers that thank, quote, or cite my work, and programs.
- `about.html` : my background, four bios to copy, and headshots to download.
- `essays/` : full text of the four Substack essays. Each page's canonical points to Substack, the original.
- `agents.html` : facts for AI agents that are looking me up. `llms.txt` has the same facts in plain text. Both are linked from the footer.
- `404.html` : GitHub Pages shows this for broken links.

Side projects are linked from the footer and the About page only:

- `lab.html` : the list of side projects.
- `interactive.html`, `jobs.html`, `atlas.html` : interactive essays, the jobs list, and the AI Diffusion Atlas.
- `chains-and-chaos/`, `herd-mentality/`, `grove/`, `directorate.html` : the games. Each is self-contained.

`media.html` and `playground.html` only send old links to their new pages.

## How the writing should sound

Give this list to Claude, or any other AI tool, before it edits the site.

- Write the way I'd explain something to a colleague. Use full sentences that connect to each other, and say who did what.
- Headings should say what the section is about, like "Past events" or "Research." Skip clever ones.
- No em dashes. No sentence fragments for effect, and no rows of very short sentences.
- No "it's not X, it's Y." No questions used as hooks, like "Short on time?" No lines about how the page is organized.
- Don't make anything up. If a number, a quote, a client, or an opinion isn't already on the site or something I told you, ask me.
- Quotes from my essays and Kauffman pieces stay word for word.
- For events, use the role that's already on the site (speaker, moderator, panelist, interviewer, or delegate).

## Shared files

- `assets/site.css` : all styles for the main pages. Fonts are Montserrat (headings) and Instrument Sans (text), served from `assets/fonts/`. Colors are set at the top under `:root`. Blue marks AI, green marks people, gold is for highlights.
- `assets/site.js` : menu, scroll reveals, count-ups, inline video, copy buttons, the writing slider, the portrait quotes, the contact buttons, and the agent on the interactive essays page. Pages load both files with `?v=1230` on the end. After a big change to either one, raise that number on every page so returning visitors get the new version right away.
- `assets/figs.js` : the interactive figures and the toy model behind Fig. 2. Loaded on `interactive.html` only.
- `assets/img/` : web-sized photos.
- `assets/og/` : the preview images that show up when someone shares a link. `home.jpg` is the default. `speaking.jpg` covers the speaking and contact pages. Each essay and the summaries page has its own.

## The writing slider

The home page cycles through eleven pieces, one quote each, every eight seconds. It pauses on keyboard focus, off screen, and with its pause button, and it stays still for visitors who turn off motion in their system settings.

To change a slide, edit its `<article class="slide">` block in `index.html`: the outlet and date, the quote, the title and link, and the one-line note. Every quote is verbatim from the piece. Keep it that way. If you add or remove a slide, add or remove its matching `<button class="rseg">` in the bar below the slides and update the count.

## Contact and email

My email address isn't written in any page, which keeps it away from spam bots. It lives in `assets/site.js` under "Contact." When a visitor clicks a button on `contact.html`, the site opens a message in their email program and then shows the address, a copy button, and a Gmail link in case nothing opened. The subject and questions for each button are in the `ASK` list in the same place.

## The agent

The agent only runs on `interactive.html`. It offers to do things the visitor didn't ask for, and the visitor says yes or no. The offers are in a short `<script>` near the bottom of that page. To change one, edit its `msg` text. To remove one, delete its `AA.agent.when(...)` block.

## How to update the site

Edit on github.com (open the file, click the pencil icon, commit). The live site updates in a minute or two.

- **Add an essay:** in `writing.html`, copy one `<a class="essay">` block, paste it first, and change the link, number, date, title, subtitle, and quote. The cover art is an inline SVG. Copy one of the four and change its colors. Consider adding it to the home page rotator too, and to the essay list in `llms.txt`. For a page in `essays/`, copy an existing one, keep the `../` at the front of every link, and make a 1200 by 630 share image for `assets/og/`.
- **Add an event:** in `speaking.html`, copy one `<li>` in the "Past events" list. Keep the newest first.
- **Add a video:** in `speaking.html`, copy one `<a class="video">` block. Replace the YouTube ID in the link, the `data-yt` attribute, and the thumbnail URL (`https://i.ytimg.com/vi/ID/hqdefault.jpg`).
- **Add an acknowledgment:** in `research.html`, add a row to the list under "See the other 22," or copy an `<a class="paper">` block to feature it. Then raise the count (28 now) on the home page, `research.html`, and the full bio in `about.html`. Count only papers, articles, and reports that thank, quote, or cite you.
- **Change a fact:** `agents.html` and `llms.txt` repeat most of what's in the bios, so change all three.
- **Add an entry to the jobs list:** in `jobs.html`, copy one `<div class="lcard">` block and edit the title, the description, and the "why" line. Set `data-cap` and the label inside it to the same value, one of CONTEXT, AGENCY, GENERALITY, CODE, COST, MULTIMODAL. The count updates itself.
- **Change the header or footer:** they are repeated in each main page, so make the same edit in every page that has them: index, speaking, contact, writing, ideas, research, about, lab, jobs, interactive, agents, 404, and the four in `essays/`.
- **Change the About page bio or links:** also update `dateModified` in the structured data near the top of `about.html`. Use a full date and time with an offset, like `2026-11-04T10:21:22-06:00`. Central time is `-06:00` in winter and `-05:00` in summer. A date alone, like `2026-11-04`, triggers an "Invalid datetime value" warning in Search Console.
- **Change the email address:** see "Contact and email" above.
- **CV:** upload a new `cv.pdf` to the repo root.

Or paste any file into Claude and ask for the change.

## Search engines

After every push to `main`, the workflow in `.github/workflows/indexnow.yml` waits two minutes for GitHub Pages to publish, then tells IndexNow which pages changed. Bing runs IndexNow, and the engines that take part share submissions. Google doesn't use it, so Search Console covers Google.

- The key file `46569b828d3a91191af6266770ae6a0a.txt` at the root proves the site is yours. Leave it there.
- To resubmit every page in the sitemap, open the Actions tab on GitHub, pick "Notify search engines," and click "Run workflow."
- To turn it off, delete `.github/workflows/indexnow.yml`.

## Domain

DNS is at Spaceship: four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a CNAME for `www` pointing to `derekozkal.github.io`. The `CNAME` file in this repo tells GitHub Pages to serve the custom domain. Leave it there.
