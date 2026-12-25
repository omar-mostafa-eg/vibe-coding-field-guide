# Vibe Coding — a field guide

Live page: https://omar-mostafa-eg.github.io/vibe-coding-field-guide/

One static page about building software by describing it: what vibe coding is, the five-beat loop, the tools, where it holds up and where it quietly breaks. It also lets you play the part most people skip.

I built it as the practical for the GDG on Campus Vibe Coding session at Innovation University.

## What's on the page

- **What it actually is.** You say what you want, a model writes the files, you open the thing and say what is wrong. The name comes from Karpathy's February 2025 post about giving in to the vibes.
- **The loop.** Five beats: prompt, generate, run, inspect, correct. The page argues inspect is the one beat no tool can do for you, and the one people skip.
- **Play the loop.** A scripted demo. Pick one of four prompts (tip calculator, countdown timer, colour palette, habit tracker), watch it build, then decide: ship it or send it back. Each build carries one planted fault that a screenshot hides, so the page makes you run the thing before you judge it. It runs offline; no model is called.
- **The toolkit.** Five kinds of tool, told apart by how much of the project they can see and change: chat assistants, editor agents, terminal agents, app builders, design to code.
- **Where it wins, where it breaks.** What the loop is good at, and the failures that do not show up until someone else clicks the third button.
- **The bottleneck moved.** From writing syntax to writing specs, from typing to reviewing, from permission to responsibility.
- **Rules that keep you out of trouble.** Eight habits, written as a checklist you can tick off.

## How it's built

Plain HTML, CSS and JavaScript. No framework, no build step, no package manager, no network calls at runtime. Fonts are self-hosted woff2. GitHub Pages serves it from `main`.

```
index.html      the page: nav, sections, footer
styles.css      all styling, including the responsive layout
fonts.css       @font-face rules for the self-hosted fonts
app.js          the loop ring, scroll behaviour, and the four-build demo
assets/         og.png (1200x630 banner), favicon.svg
fonts/          Inter, a serif and a mono, as woff2
screenshot/     desktop and mobile captures
tools/og.html   the source used to render the banner
```

## Built with AI

I built this with Google AI tools, following the workflow from the session: an idea, then the project specs, then the interface, then the build, then testing what came back, then deploy.

Working on it was the same loop the page describes. I described a section, the tools wrote the HTML, CSS and JavaScript, I opened the page and found what it got wrong, and sent it back until it held. Every build in the demo is real and runs offline, so the faults are real too: the calculator calculates, the timer counts, the palette generates.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly in a browser works too.

## Deployed

GitHub Pages, from `main`: https://omar-mostafa-eg.github.io/vibe-coding-field-guide/
