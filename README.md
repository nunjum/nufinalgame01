# Escape the Chain · night investigation edition (RISK: High Tech)

A **30-minute, 2–4 player** 3D escape room about forced labor in the cobalt supply chain. Each player walks their own investigator through **five realistic night-time 3D levels** (rain, wet ground, floodlights and shadows), one for each stage of the chain. A **briefing page** comes before every level. Every level ends in a **Monte Carlo simulation** with a live **map**. The companies and people in the levels are **fictional**. The **introduction and ending show the real cases** behind each level, with sources.

> **Play:** open `index.html` in a browser, or turn on GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root). It needs no install and no outside libraries: the 3D is hand-written WebGL.

---

## 1. Concept

**One-liner:** your team has 30 minutes to walk the supply chain backwards, from a detained phone shipment to a hidden mine, and prove where the cobalt came from using simulations.

**Story:** a container of *Aurora X* phones from *Northstar Mobile* (fictional) is detained under a forced-labor import ban. The players are a team of *Lumen Watch* investigators (from the RISK: High Tech board game). They trace the shipment through five levels and present their case at a customs hearing.

**Why co-op and 3D:** forced labor stays hidden because no single actor sees the whole chain. In the game, no single player can either. Each clue pad belongs to one player, so the team has to split up, share what they find and reason together.

| Brainstorm idea | How this version does it |
|---|---|
| Levels = the supply chain | 5 walkable 3D levels: Shipping → Assembly → Refining → Mines → Customs |
| Monte Carlo simulations | Every level has a lab with 4,000–10,000 random trials and a histogram |
| Advanced mapping | Every level has a live map drawn from the simulation (see below) |
| 2, 3 or 4 players with their own characters | Animated 3D investigators, each with their own keys, moving at the same time |
| Fictional actors, real cases | Fictional companies and staff in play; the intro and ending show the real cases with sources |
| 30 minutes | Built-in 30-minute timer, which can be turned off. When it runs out you continue in overtime. |
| ORACLE AI agent | 3 graded hints per level |

---

## 2. Specification (as built)

### Players and controls
| Player | Keys | Colour |
|---|---|---|
| 1 | W A S D | Yellow |
| 2 | Arrow keys | Blue |
| 3 | I J K L | Green |
| 4 | T F G H | Pink |

- Everyone moves at the same time. Movement follows the camera, so "up" always means away from the screen.
- **Mouse / touch:** select a player's name chip (or press 1–4), then click the floor. The character finds a path around obstacles (A* pathfinding).
- **Keyboard-only / screen reader:** the "Walk to" buttons under “Your steps” send the selected player to their rings.
- **Camera:** drag to rotate, scroll or pinch to zoom, or use the on-screen buttons.

### Clear instructions (this version)
- **How to play** on the start screen: six numbered step cards and a controls table with each player's keys.
- **Next step banner** at the top of the 3D view. It always says what to do now, by name and colour (e.g. “Maya → clue 1 · Ana → the simulator”).
- **Floating markers** above every ring a player still has to reach. Ring labels say “Clue 1 · Maya step here”.
- **Your steps** in the side panel: five numbered steps, with the current one highlighted in orange and finished ones ticked.
- Numbered mini-instructions in every Monte Carlo lab, and a “What to do in this level” list on every briefing page.
- A **Controls** card in the 3D view (open on level 1 on larger screens).

### Level briefings (this version)
Before every level, the team sees a **briefing screen**: a rotating 3D preview of the site, a short synopsis of the story so far, **the question the level asks**, where it takes place, who they'll meet, which simulation and map they'll use, what to look for, and which player is responsible for which pad. Briefings **explain the level without giving the answer**. The timer pauses while the team reads, and the mine level carries a content note. Briefing text is in `SYNOPSIS` in `data.js`.

| Level | Briefing question (no answer given) |
|---|---|
| 1. Container Dock | Which route did the container really take, and could it have stopped somewhere its labels were changed? |
| 2. Assembly Plant | What share of the batteries really comes from supplier KX? |
| 3. Refinery | Could the certified ore alone have produced everything Halvard shipped? If not, how much came from somewhere else? |
| 4. Mine | How many hand-dug pits are really on the concession, including the ones no one photographed? |
| 5. Customs Hearing | How much of the shipment is likely affected, and should it be detained or released? |

### Level loop
0. Read the briefing, then press **Enter level**.
1. Each player walks onto **their own clue pads** (shown in their colour) to collect clue documents.
2. One player walks onto the **simulation console**, which unlocks the Monte Carlo lab and the map.
3. Run the simulation, then **solve the lock**.
4. **Everyone stands on the exit pad** to escape. You get an evidence card and one digit of the case code.

With 2 or 3 players, some players own more than one pad. With 4 players, everyone owns exactly one.

### Levels
| # | Level | Fictional character | Monte Carlo lab | Advanced map | Lock |
|---|---|---|---|---|---|
| 1 | Container Dock | Ines Marlow, Tidewater Logistics | 10,000 voyages on 3 routes | World map: route width = probability of a 41-day voyage; each dot is a simulated ship's position on day 41 | Free Trade Zone transshipment (digit 2) |
| 2 | Assembly Plant | Oren Vale, Brightline Assembly | 5,000 random inspections at a chosen KX share | Supplier flow map plus a heat strip of which KX shares fit the sample | 28–42% (digit 0) |
| 3 | Refinery | Dr. Sana Ruiz, Halvard Refining | 5,000 quarters with random recovery rates | Mass-balance flow (Sankey) map: certified vs undeclared feed, and the simulated 5–95% output band vs the reported 1,650 t | 820–1,150 t (digit 1) |
| 4 | Mine | Dorian Kask, Kestrel Mining Group | 4,000 capture–recapture survey pairs | Concession map: pits seen by survey 1, survey 2 and both, plus the estimated unseen pits | 85–125 pits (digit 6) |
| 5 | Customs Hearing | Officer Amara Reyes; Northstar Mobile | 5,000 draws combining the uncertainty from all four levels (about 11% of phones affected) | Chain map: mine → refinery → assembly → hub → customs | Evidence order, code **2016**, Detain |

### Real cases (intro and ending)
| Real case | Source |
|---|---|
| 27.6 million people in forced labour on any given day in 2021 (about 3.3 million children) | ILO, Walk Free & IOM (2022) |
| Children as young as seven in DRC cobalt mines; 87 miners interviewed, 17 of them children | Amnesty International & Afrewatch (2016) |
| 16 multinationals contacted; none had traced their cobalt beforehand | Amnesty International (2016) |
| Cobalt traded to Congo Dongfang Mining (a Huayou Cobalt subsidiary) and on to battery makers | Amnesty International (2016) |
| Solar products routed through Cambodia, Malaysia, Thailand and Vietnam to avoid duties | US Department of Commerce (2023) |
| Multiple systems estimation: 10,000–13,000 potential victims of modern slavery in the UK; the method's reliability has since been questioned | UK Home Office (2014) |

*Check the wording against the original sources before presenting.*

### 3D engine (night investigation look)
- Hand-written WebGL 1, no libraries. Each level has 7–10 lights: sodium and LED floodlights, lamps, lit windows and headlights. A shadow map gives soft shadows from the main floodlight.
- Procedural surface detail in the shader: wet concrete with slab joints and puddles that reflect the lights, ribbed and rusty steel containers, red mud, tarp, wood, parquet floor, cork board and dark glass.
- Light shafts in the mist, bloom around bright lights, rain streaks outdoors, a film-style colour grade, vignette and grain.
- **Characters** are detailed workers in hi-vis vests in each player's colour, with reflective strips that catch the light, hard hats and headlamps in the mine. They are animated every frame (walk cycle, bobbing, turning).
- **Collision** against every obstacle, plus A* pathfinding on a 0.3 m grid for click-to-walk.
- **Graphics: High / Low** button in the header. Low uses fewer pixels, smaller shadows and less blur, for older laptops and phones. Phones start on Low.
- Name tags and ring labels are HTML positioned over the 3D scene each frame.

### Accessibility
- Every action can be done by keyboard. The "Walk to" buttons offer an alternative to steering.
- A skip link, a visible focus outline, labelled dialogs, and a live region that announces clues, unlocks and hints.
- Charts and maps have text readouts; colour is never the only signal (pads and objectives are labelled with names).
- Reduce motion is respected. The timer can be turned off, and running out means overtime, not failure.
- Progress saves automatically in the browser.

### Files
```
/index.html   ← the game (screens, night WebGL engine, 3D levels, characters, pathfinding, Monte Carlo labs, maps)
/data.js      ← story, clues, answers, hints, real cases, level layouts, player keys (edit here)
/README.md    ← this file
```
`?still=1` in the URL pauses the animation loop (used for automated testing).

---

## 3. Plan

| Phase | Goal | Output |
|---|---|---|
| **0. Done** | Playable 3D co-op build | 5 levels with briefings, 2–4 players, Monte Carlo + map per level, intro and ending with real cases |
| **1. Playtest (week 1)** | 2–3 teams of 2–4 | Time per level (target 5–6 min), confusion points, keyboard crowding with 4 players |
| **2. Balance & accuracy (week 2)** | Tune | Answer ranges, hint wording, fact-check every real case |
| **3. Polish (week 3)** | Classroom-ready | Sound cues, a projector mode, a facilitator guide, a printable evidence sheet |
| **4. Class run (week 4)** | Final session | Teams play, then a whole-class debrief |

## 4. Backlog

**P0: before class**
- [ ] Playtest with 4 players on one keyboard. If it's too crowded, try gamepad support or phones as controllers.
- [ ] Fact-check every real-case paragraph against its source
- [ ] Facilitator guide and a content note for students
- [ ] Screen-reader and keyboard-only test

**P1: features**
- [ ] Gamepad support (up to 4 controllers)
- [ ] Role abilities: an analyst sees extra data in the lab, a field investigator moves faster, a legal expert gets an extra hint
- [ ] Animated props (rotating drone rotors, moving conveyor, cranes)
- [ ] An online mode where each player uses their own device
- [ ] Optional LLM-powered ORACLE through a backend proxy (never put keys in the page)

**P2: stretch**
- [ ] A second storyline using the same engine (conflict gold, or semiconductor-grade neon)
- [ ] A link to the RISK: High Tech board game
- [ ] Localisation, and audio descriptions of each level

## 5. Credits
Built for the Ethical Tech CoLab final gamified experience, as a companion to *RISK: High Tech · Supply Chain Edition*. All companies and people inside the levels are fictional. The real cases are cited from the sources above.
