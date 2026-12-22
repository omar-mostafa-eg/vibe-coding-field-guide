![Vibe Coding field guide](assets/og.png)

# Vibe Coding — a field guide

What vibe coding actually is, how the five-beat loop works, the tools, where it wins, where it quietly breaks, and a playable build you can test yourself.

![The hero of the page on desktop](screenshot/desktop-hero.png)

## What this page is

A single static page about building software by describing it. It walks through six sections:

- **What it actually is.** You say what you want, a model writes the files, you open the thing and say what's wrong. The name arrived in February 2025, when Andrej Karpathy described a mode of working where you "fully give in to the vibes" and stop reading the diffs.
- **The loop.** Five beats: prompt, generate, run, inspect, correct. Beat four, inspect, is the one people skip, and the page argues it's the only one no tool can do for you.
- **Play the loop.** An interactive demo, described below.
- **The toolkit.** Five shapes of tool, told apart by how much of your project they can see and change.
- **Where it wins, where it breaks.** A reading of the field from the work, not a measured study.
- **Rules that keep you out of trouble.** Eight habits, written as a checklist you can tick off.

No frameworks, no build step, no network calls, one page.

## The interactive demo

The demo is a scripted replay that runs entirely offline. No model is called; the traces, the code snippets and the builds are all local.

Pick one of four prompts and the page walks the loop in front of you: it states the intent, writes the app, opens it, and then stops at beat four and asks you to look at it. Each of the four builds carries **one planted fault**, the kind a model produces and a screenshot hides. The apps are real, so the fault is real: the calculator calculates, the timer counts, the palette generates.

| Build | The planted fault | How it shows up |
| --- | --- | --- |
| Tip calculator | The percentage buttons are wired, but the maths is hard-coded at 15% | Set the bill to 100 and tap 25%. The button lights up, the total doesn't move |
| Countdown timer | Start ignores the minutes field and always runs 60 seconds | Set it to 3 minutes and press start. The screen looked right because 60 was the default |
| Colour palette | Shuffle regenerates four swatches and leaves the first one fixed | Press shuffle twice. Nothing errors; one colour just stops responding |
| Habit tracker | The counter never updates when you tick a habit | Add two habits, tick one. The list state is right, the one number you'd show someone is wrong |

Each build offers the same two buttons, and they're the whole point of the page:

- **Looks right, ship it** ships the build with the fault intact. The trace stamps "bug shipped", the fault is named, and the page tells you what it costs: a button that says 25% while the maths says 15%, a counter stuck at zero, a palette that quietly goes stale.
- **Something's off, send back** sends a short note back, the model patches one thing and re-runs, and the trace shows the fix landing. That's the loop working.

The gate hint tells you what to try. The fault is always findable in a click or two; that's the point being made.

## Run it locally

There is nothing to install and nothing to build. Open `index.html` in a browser, or serve the folder if you'd rather use a local address:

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
├── screenshot/             desktop and mobile captures of the page and the demo
└── tools/
    └── og.html             the source used to render the banner
```

## Credit

Built by Omar Mostafa.
