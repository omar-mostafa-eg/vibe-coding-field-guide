<p align="center">
  <a href="https://omar-mostafa-eg.github.io/vibe-coding-field-guide/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
      <img src="assets/header-light.svg" width="100%" alt="Vibe Coding: a field guide, by Omar Mostafa">
    </picture>
  </a>
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white&labelColor=08080B">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white&labelColor=08080B">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=08080B&labelColor=08080B">
</p>

<p align="center">
  <img alt="no build step" src="https://img.shields.io/badge/build-none-C8F751?style=flat-square&labelColor=08080B">
  <img alt="no dependencies" src="https://img.shields.io/badge/dependencies-none-C8F751?style=flat-square&labelColor=08080B">
  <img alt="hosted on GitHub Pages" src="https://img.shields.io/badge/hosted%20on-GitHub%20Pages-181717?style=flat-square&labelColor=08080B&logo=github&logoColor=white">
  <img alt="last commit" src="https://img.shields.io/github/last-commit/omar-mostafa-eg/vibe-coding-field-guide?style=flat-square&labelColor=08080B&color=C8F751">
</p>

<p align="center">
  <b>Software you describe, not type.</b><br>
  A single page on vibe coding: the five-beat loop, the toolkit, where it wins, where it quietly breaks, and a build you can play.
</p>

<p align="center">
  <a href="https://omar-mostafa-eg.github.io/vibe-coding-field-guide/"><b>Open the live page →</b></a>
  &nbsp;·&nbsp; <a href="#play-the-loop">Play the loop</a>
  &nbsp;·&nbsp; <a href="#run-it-locally">Run it locally</a>
</p>

<p align="center">
  <img src="assets/stats.svg" alt="At a glance: 5 beats in the loop, 4 builds to play with, 1 beat everyone skips, 0 dependencies." width="880">
</p>

<img src="assets/divider.svg" width="100%" alt="">

## Contents

- [Play the loop](#play-the-loop)
- [How the demo works](#how-the-demo-works)
- [The five-beat loop](#the-five-beat-loop)
- [What's on the page](#whats-on-the-page)
- [Screens](#screens)
- [Built with AI](#built-with-ai)
- [Run it locally](#run-it-locally)
- [File structure](#file-structure)
- [Credit](#credit)

<img src="assets/divider.svg" width="100%" alt="">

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

<img src="assets/divider.svg" width="100%" alt="">

## How the demo works

<p align="center">
  <img src="assets/demo-flow.svg" alt="Flow diagram: pick a prompt, the build runs offline with no model call, the app opens, you check it at beat four where one planted fault is waiting, and then either ship it and the trace names the cost, or send it back for one patch and one re-run that loops into the app again." width="880">
</p>

<p align="center"><sub><b>Fig. 01</b> · the whole demo in five boxes. Everything after the prompt is local, and the only branch that closes the loop is the one you take.</sub></p>

<img src="assets/divider.svg" width="100%" alt="">

## The five-beat loop

<p align="center">
  <img src="assets/loop.svg" alt="Diagram of the five-beat loop: prompt, generate, run, inspect, correct, drawn clockwise, with beat four marked as the skipped beat, and an arrow carrying the correction back in as the next prompt." width="880">
</p>

<p align="center"><sub><b>Fig. 02</b> · the loop runs clockwise. Beat 04 is where projects are won or quietly lost.</sub></p>

The first three beats are the model's. The last two are yours, and no tool can do beat four for you, because the tool doesn't know what you meant. A model can tell you the code runs. Only you can tell it whether it does the right thing.

<img src="assets/divider.svg" width="100%" alt="">

## What's on the page

Six sections, one page:

- **What it actually is.** You say what you want, a model writes the files, you open the thing and say what's wrong. The name arrived in February 2025, when Andrej Karpathy described a mode of working where you "fully give in to the vibes" and stop reading the diffs.
- **The loop.** Five beats: prompt, generate, run, inspect, correct. Beat four is the one people skip, and the page argues it's the only one no tool can do for you.
- **Play the loop.** The demo above.
- **The toolkit.** Five shapes of tool, told apart by how much of your project they can see and change.
- **Where it wins, where it breaks.** A reading of the field from the work, not a measured study.
- **Rules that keep you out of trouble.** Eight habits, written as a checklist you can tick off.

No frameworks, no build step, no network calls, one page.

<img src="assets/divider.svg" width="100%" alt="">

## Screens

<p align="center">
  <img src="screenshot/desktop-hero.png" alt="The page on a desktop screen: the hero, the loop ring, and the five beats" width="620">
  <img src="screenshot/mobile-hero.png" alt="The same page on a phone, the loop ring stacked under the headline" width="170">
</p>

<p align="center"><sub>Desktop and mobile. The layout is the same page at two widths.</sub></p>

<img src="assets/divider.svg" width="100%" alt="">

## Built with AI

This page was built with Google's AI tools, and with a fair amount of me. The workflow was the one the page describes: an idea, the specs, the interface, the build, then testing what came back.

The tools wrote a lot of the HTML, CSS and JavaScript. I wrote the spec they worked from, decided what each section had to say, and read every build back. When the page got something wrong I found it, said what was wrong, and sent it back. That judgement is the part the tools can't supply, and it is the same point the page makes at beat four.

Every build in the demo is real and runs offline, so the faults are real too: the calculator calculates, the timer counts, the palette generates.

<img src="assets/divider.svg" width="100%" alt="">

## Run it locally

Nothing to install and nothing to build. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

<img src="assets/divider.svg" width="100%" alt="">

## File structure

```
.
├── index.html              the whole page: hero, six sections, footer
├── styles.css              all styling, including the responsive layout
├── fonts.css               @font-face rules for the self-hosted fonts
├── app.js                  the loop ring, scroll behaviour, and the four-build demo
├── assets/
│   ├── og.png              1200x630 banner for link previews and this README
│   ├── favicon.svg
│   ├── loop.svg            Fig. 02, the five-beat loop
│   ├── demo-flow.svg       Fig. 01, how the demo works
│   ├── stats.svg           the at-a-glance strip at the top of this README
│   └── divider.svg         the rule between sections in this README
├── fonts/                  Inter, a serif and a mono, self-hosted as woff2
├── screenshot/
│   ├── demo.gif            the demo above, recorded from the live page
│   └── ...                 desktop and mobile captures
└── tools/
    └── og.html             the source used to render the banner
```

<img src="assets/divider.svg" width="100%" alt="">

## Credit

Built by Omar Mostafa.

<p align="center">
  <a href="https://omar-mostafa-eg.github.io/vibe-coding-field-guide/"><b>Open the field guide →</b></a>
</p>
