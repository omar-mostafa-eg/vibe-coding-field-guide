<p align="center">
  <a href="https://omar-mostafa-eg.github.io/vibe-coding-field-guide/">
    <img src="assets/og.png" alt="Vibe Coding: a field guide. Software you describe, not type." width="900">
  </a>
</p>

<p align="center">
  <img alt="stack: plain HTML, CSS and JavaScript" src="https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-2F2F37?style=flat-square&labelColor=08080B">
  <img alt="no build step" src="https://img.shields.io/badge/build-none-C8F751?style=flat-square&labelColor=08080B">
  <img alt="no dependencies" src="https://img.shields.io/badge/dependencies-none-C8F751?style=flat-square&labelColor=08080B">
  <img alt="hosted on GitHub Pages" src="https://img.shields.io/badge/hosted%20on-GitHub%20Pages-181717?style=flat-square&labelColor=08080B&logo=github&logoColor=white">
</p>

<p align="center">
  <b>Software you describe, not type.</b><br>
  A single page on vibe coding: the five-beat loop, the toolkit, where it wins, where it quietly breaks, and a build you can play.
</p>

<p align="center">
  <a href="https://omar-mostafa-eg.github.io/vibe-coding-field-guide/"><b>Open the live page →</b></a>
</p>

## Play the loop

<p align="center">
  <img src="screenshot/demo.gif" alt="The interactive demo being played: a prompt is picked, the loop builds a tip calculator, beat four asks for a check, the 25% button is tapped and the total does not move, the build is sent back, patched, and shipped clean." width="900">
</p>

<p align="center"><sub>Recorded from the live page: pick a prompt, watch it build, catch the planted fault, send it back.</sub></p>

The demo is a scripted replay that runs entirely offline. No model is called; the traces, the code snippets and the builds are all local.

Pick one of four prompts and the page walks the loop in front of you: it states the intent, writes the app, opens it, and then stops at beat four and hands the check to you. Each build carries **one planted fault**, the kind a model produces and a screenshot hides. The apps are real, so the fault is real: the calculator calculates, the timer counts, the palette generates.

| Build | The planted fault | How it shows up |
| --- | --- | --- |
| Tip calculator | The percentage buttons are wired, but the maths is hard-coded at 15% | Set the bill to 100 and tap 25%. The button lights up, the total doesn't move |
| Countdown timer | Start ignores the minutes field and always runs 60 seconds | Set it to 3 minutes and press start. The screen looked right because 60 was the default |
| Colour palette | Shuffle regenerates four swatches and leaves the first one fixed | Press shuffle twice. Nothing errors; one colour just stops responding |
| Habit tracker | The counter never updates when you tick a habit | Add two habits, tick one. The list state is right, the one number you'd show someone is wrong |

Each build offers the same two buttons, and they're the whole point of the page:

- **Looks right, ship it** ships the build with the fault intact. The trace stamps "bug shipped", names the fault, and tells you what it costs.
- **Something's off, send back** sends a short note back, the model patches one thing and re-runs, and the trace shows the fix landing. That's the loop working.

The gate hint tells you what to try. The fault is findable in a click or two; that's the point being made.

## What's on the page

Six sections, one page:

- **What it actually is.** You say what you want, a model writes the files, you open the thing and say what's wrong. The name arrived in February 2025, when Andrej Karpathy described a mode of working where you "fully give in to the vibes" and stop reading the diffs.
- **The loop.** Five beats: prompt, generate, run, inspect, correct. Beat four is the one people skip, and the page argues it's the only one no tool can do for you.
- **Play the loop.** The demo above.
- **The toolkit.** Five shapes of tool, told apart by how much of your project they can see and change.
- **Where it wins, where it breaks.** A reading of the field from the work, not a measured study.
- **Rules that keep you out of trouble.** Eight habits, written as a checklist you can tick off.

No frameworks, no build step, no network calls, one page.

## Screens

<p align="center">
  <img src="screenshot/desktop-hero.png" alt="The page on a desktop screen: the hero, the loop ring, and the five beats" width="620">
  <img src="screenshot/mobile-hero.png" alt="The same page on a phone, the loop ring stacked under the headline" width="170">
</p>

<p align="center"><sub>Desktop and mobile. The layout is the same page at two widths.</sub></p>

## Run it locally

Nothing to install and nothing to build. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## File structure

```
.
├── index.html              the whole page: hero, six sections, footer
├── styles.css              all styling, including the responsive layout
├── fonts.css               @font-face rules for the self-hosted fonts
├── app.js                  the loop ring, scroll behaviour, and the four-build demo
├── assets/
│   ├── og.png              1200x630 banner for link previews and this README
│   └── favicon.svg
├── fonts/                  Inter, a serif and a mono, self-hosted as woff2
├── screenshot/
│   ├── demo.gif            the demo above, recorded from the live page
│   └── ...                 desktop and mobile captures
└── tools/
    └── og.html             the source used to render the banner
```

## Credit

Built by Omar Mostafa.
