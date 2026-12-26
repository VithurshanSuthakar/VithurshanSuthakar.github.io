# vithurshansuthakar.github.io

Personal academic website of **Vithurshan Suthakar** — PhD candidate in Earth and Space Science, York University. Optical detection and image processing for Space Situational Awareness.

Static site with no build step. `index.html` contains the content and demos, with the portfolio visual styles in `assets/research.css`. Hosted on GitHub Pages.

## Structure

```
.
├── index.html      # page content and interactive demo logic
├── 404.html        # custom not-found page in the same style
├── assets/         # photos (pre-optimized for web)
├── .nojekyll       # tells GitHub Pages to skip Jekyll processing
└── LICENSE
```

## Deploying to GitHub Pages

1. Create a repository named exactly `<your-username>.github.io` (for a user site at the root URL). For this account: `VithurshanSuthakar.github.io`.
2. Push the contents of this folder to the `main` branch:

   ```bash
   cd path/to/this/folder
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin git@github.com:VithurshanSuthakar/VithurshanSuthakar.github.io.git
   git push -u origin main
   ```

3. In the repo: **Settings → Pages → Source: Deploy from a branch → main / (root)**. For `<username>.github.io` repos this is usually enabled automatically.
4. The site goes live at `https://vithurshansuthakar.github.io/` within a minute or two.

## Updating content

Everything lives in `index.html`:

- **Selected projects** — update the three featured research entries in `#research`. Use attributed observation imagery or hardware photos, and distinguish flight results from pre-flight work.
  The DUST thumbnail is resized from the [DUST project annotation figure](https://vithurshansuthakar.github.io/DUST/). The RSONAR photograph is Fig. 1 from Suthakar et al., Sensors 26(1), 179 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), resized for the web.
- **Publications** — add a `<li class="pub-item" data-type="journal|proceedings|conference|preprint|dataset|thesis">` block inside `#pub-list`. The filter buttons pick up `data-type` automatically.
- **Experience / Teaching / Awards** — copy an existing `.post`, `.course`, or `.award-item` block.
- **Photos** — drop into `assets/` and reference with a `.figure` block. Resize to ≤1600 px wide and compress before committing (keeps the page fast).

## Notes

- Social-preview (`og:`) and canonical URLs in `<head>` point to `https://vithurshansuthakar.github.io/` — update if you ever attach a custom domain (also add a `CNAME` file containing the domain).
- The photo viewer uses a native dialog. The streak simulation and population history animate only on request and respect reduced-motion settings. Publication filters restore from the URL (for example, `?publications=journal#publications`).
- The page has a print stylesheet, so **Ctrl/Cmd-P** produces a clean CV-style printout.

## Live Space-Track scoreboard

The "orbital environment" strip reads from `data/spacetrack.json`, refreshed daily from the **Space-Track.org authenticated API** (the `boxscore` class, whose `COUNTRY=ALL` row holds the global totals shown on the public scoreboard).

- Credentials live in two repository secrets, **`SPACETRACK_USER`** and **`SPACETRACK_PASS`** (Settings → Secrets and variables → Actions). The workflow passes them to `scripts/fetch_spacetrack.py` as environment variables; they never appear in the committed files.
- The four published figures map from the API as: `active_payloads = ORBITAL_PAYLOAD_COUNT`, `debris = ORBITAL_DEBRIS_COUNT`, `total = ORBITAL_TOTAL_COUNT`, and `analyst_objects = total − payloads − debris` (matching the public page's "Analyst Objects").
- **Failure is non-fatal by design.** If credentials are missing/rejected or Space-Track is unreachable, the script logs the reason, leaves the existing JSON untouched, and exits 0 — so the workflow stays green and the site keeps showing the last good snapshot. Run with `STRICT=1` locally if you want a hard failure while debugging: `STRICT=1 python scripts/fetch_spacetrack.py`.

## Live SSA section

The portfolio contains three interactive demonstrations:

- **Live ground tracks** — `data/tles.json` (refreshed daily by the same workflow, from CelesTrak) propagated client-side with SGP4 via a vendored copy of [satellite.js](https://github.com/shashwatak/satellite-js) v5 (`assets/vendor/satellite.min.js`, MIT). The map shows CASSIOPE, Swarm A, B and C, and NEOSSat. To change the object set, edit `TARGETS` in `scripts/fetch_tles.py`.
- **Streak-detection demo** — pure canvas simulation, no data dependencies.
- **Population timeline** — approximate historical counts hard-coded in `index.html` (search `POPULATION TIMELINE`); the 2026 readout uses the dated scoreboard snapshot.

## Journal figure sources and licenses

- [Recent Advances in Space-Based Space Situational Awareness (SB-SSA): A Review](https://doi.org/10.5140/JASS.2026.43.4.181), [Figure 1](https://www.janss.kr/journal/jass/jass-43-4/gif/jass-43-4-181-g1.gif), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), original GIF served locally so the figure does not depend on a cross-site image request.

- <a href="https://doi.org/10.3390/s26206400">Initial Orbit Determination of Low-Earth-Orbiting Objects Using Multi-Site Space-Based Optical Observations</a> · Figure 3 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
- <a href="https://doi.org/10.3390/aerospace13070607">Space Situational Awareness in Very Low Earth Orbit for Re-entry Object Monitoring</a> · Figure 2 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
- <a href="https://doi.org/10.1038/s41597-026-07736-9">An On-Orbit Star Tracker Benchmark for Resident Space Object Detection and Attitude Estimation</a> · Figure 3 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
- <a href="https://doi.org/10.3390/aerospace13030287">Light-Curve Classification of Resident Space Objects for Space Situational Awareness: A Scoping Review</a> · Figure 3 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
- <a href="https://doi.org/10.3390/rs18050755">Resident Space Object (RSO) Tracking in Space-Based, Low Resolution, Non-Constant-Attitude Imagery</a> · Figure 8 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
- <a href="https://doi.org/10.3390/s26010179">RSONAR: Data-Driven Evaluation of Dual-Use Star Tracker for Stratospheric Space Situational Awareness (SSA)</a> · Figure 8 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
- <a href="https://doi.org/10.1016/j.asr.2025.08.006">OrbitTrack: Advanced RSO Detection and Tracking from Wide Field-of-View On-Orbit Images</a> · Figure 4 · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a>
- <a href="https://doi.org/10.3390/rs16050749">Technology Demonstration of Space Situational Awareness (SSA) Mission on Stratospheric Balloon Platform</a> · Figure 2 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
- <a href="https://doi.org/10.3390/s23249668">Comparative Analysis of Resident Space Object (RSO) Detection Methods</a> · Figure 4 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · resized for web
