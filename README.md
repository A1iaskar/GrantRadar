# Zhylu

When the heating dies at −30°, Zhylu finds the broken pipe from residents' answers and helps get people to warmth in time.

*Жылу* is Kazakh for warmth. It is also the name of the custom in which a whole community helps a family hit by disaster.

## What it does

1. **Finds the break.** Residents answer one question: are your radiators cold? Zhylu ranks every pipe section by probability, and expects some answers to be wrong.
2. **Chooses who to ask next.** It picks the building whose answer narrows the search the most.
3. **Forecasts the cold.** Each building gets a countdown to 12° indoors, based on its type and corrected by thermometer readings.
4. **Matches people with warm places.** It minimises total walking, respects capacity and step-free needs, and avoids leaving out the most urgent homes.
5. **Writes the message** a dispatcher can send to the utility.

The interface is in English, Russian and Kazakh.

## Run it

Open `index.html` in a browser. There is nothing to install.

```bash
npm test
```

```bash
npm run benchmark
```

## Does the search work?

The benchmark simulates 5,000 breaks in a network of 30 sections, where 1 answer in 10 is wrong. This is how often the first guess is exactly the right section:

| Answers | Zhylu chooses who to ask | Random homes |
|---|---|---|
| 4 | 25% | 18% |
| 8 | 52% | 30% |
| 12 | 74% | 39% |
| 16 | 87% | 46% |

The simulation and the search share the same error model, so real results may be worse. Testing on real outage logs is the next step.

## How it works

| Part | Method | Code |
|---|---|---|
| Break location | Bayesian inference over the pipe tree | `locate` |
| Next question | Expected information gain | `bestQuestion` |
| Cooling | `T(t) = Tout + (T0 − Tout)·e^(−t/β)` | `tempAt`, `hoursUntil`, `fitBeta` |
| Matching | Hungarian algorithm | `matchHelp` |

All of it is in `js/engine.js`, plain JavaScript with no dependencies.

## Limits

- The district, residents and pipe ages are made up.
- Answers stay in one browser tab. There is no server yet.
- The β values are engineering assumptions, not measurements.
- It assumes one break at a time in a tree-shaped network. Real networks can have loops.
- It has not been tested with a utility and does not replace emergency services.

## AI disclosure

This prototype (idea research, code, texts and translations) was built with Claude Code. Before submitting, the team should add what it wrote, changed and checked itself.
