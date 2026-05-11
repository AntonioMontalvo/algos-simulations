# algos-simulations — Project Progress Log

## Purpose

A personal learning project. Not intended for showcasing. The goal is to:

1. Learn what simulations are by building one from scratch
2. Learn p5.js (a creative coding / animation library — total unknown before this project)
3. Reinforce sorting and tree algorithm knowledge visually, alongside a planned study period on those topics
4. Build at a slow, deliberate pace — understanding each piece before moving to the next

The owner came from a MyPortfolio workspace (kanban app, invoice app, ecommerce app) and intentionally separated this project into its own workspace and repository as a clean break from career-showcase work.

---

## Key Decisions Made

### Why a simulation project?

The owner had been watching scientists run simulations and wanted to try building one. The insight from the first conversation was that an **algorithm visualizer IS a simulation** — the array at each moment is state, each comparison/swap is a time step, and you tune parameters (algorithm, array size, distribution) to observe different emergent behavior. This makes it the ideal first simulation: grounded in something actively being studied.

### Why p5.js?

Several options were evaluated:

| Option                    | Verdict                                         |
| ------------------------- | ----------------------------------------------- |
| TypeScript + raw Canvas   | Lower level, more boilerplate, more to learn    |
| p5.js + TypeScript + Vite | **Chosen** — built for exactly this use case    |
| React + Canvas            | Fights React's render model, wrong mental model |
| D3.js                     | SVG transitions, not a real animation loop      |
| Python + Pygame           | Adds language/runtime friction                  |

p5.js was chosen because its `setup()` / `draw()` loop maps directly to how simulations are described: _initialize → update → render → repeat_. The owner had zero prior knowledge of p5.js — learning it is part of the point.

### Why separate workspace / repo?

- Different purpose from portfolio projects (learning vs. showcasing)
- Different lifecycle (grows organically over months as new algorithms are studied)
- No deployment pressure — freedom to experiment and be messy
- Repo is **public** on GitHub (name: `algos-simulations`)

### Pace preference

**Slow and deliberate.** The owner explicitly asked to build step by step, exploring ideas at each stage, not jumping ahead to a finished product. Previous session: a full visualizer was scaffolded ahead of time and had to be reverted. Going forward: each step is agreed on before coding begins.

---

## Tech Stack

- **Vite** — build tool / dev server
- **TypeScript** — language
- **p5.js** — animation / drawing library (`npm install p5` + `@types/p5`)
- No framework (no React, no Vue)

---

## Current File Structure

```
algos-simulations/
  index.html          ← minimal, just loads the script
  src/
    main.ts           ← entry point, contains the entire p5 sketch (~40 lines)
    style.css         ← 3-line reset (removes margins, hides scrollbar)
  package.json
  tsconfig.json
  node_modules/
```

Everything lives in `main.ts` for now. No modules, no abstractions, no UI.

---

## What Exists Right Now

A single p5.js sketch in `src/main.ts` that:

- Creates a full-window canvas
- Draws one blue rectangle that slides from left to right, wrapping when it hits the edge
- Resizes correctly when the browser window resizes

This is the "hello world" of p5.js. It demonstrates the core loop working. Nothing else has been built.

---

## Planned Next Steps (to be taken one at a time)

1. **Draw an array of bars** — instead of one moving rectangle, draw N bars whose heights represent values in an array. This is the visual foundation of the sorting visualizer.
2. **Shuffle the array** — generate a random array and render it
3. **Animate one sorting algorithm** — start with Bubble Sort, stepping through it frame by frame
4. **Add a Start button** — trigger the sort on click
5. **Add speed control** — slider to control how fast the simulation runs
6. Later: **more algorithms** (Selection, Insertion Sort)
7. Later: **Tree visualizer** (once tree algorithms are being studied)

---

## How to Run

```bash
cd "/Users/yo.prototype/Documents/Code/Software Technologies/algos-simulations"
npm run dev
# Opens at http://localhost:5173
```

---

## Notes for Next Chat Session

- Read this file first before asking the owner what they want to do
- Ask what the next step should be — do not assume and jump ahead
- The owner is learning p5.js from zero — explain what each new concept does before writing it
- Keep changes small and observable: write code → run it → owner sees it working → then next step
