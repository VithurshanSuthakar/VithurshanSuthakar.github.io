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
- The photo viewer uses a native dialog. The DUST research video is inside a closed-by-default disclosure and does not autoplay. The selected-publications view highlights four published first-author journal papers; all other publication filters retain the original order and restore from the URL (for example, `?publications=journal#publications`). The teaching disclosure keeps the remaining ten teaching assistantships accessible.
- The page has a print stylesheet, so **Ctrl/Cmd-P** produces a clean CV-style printout.

## Archived interactive examples

The ground-track map, orbital population chart and streak exercise were removed from the public portfolio to keep the focus on research. Their previous implementation remains available in Git history. The existing orbital data files, vendor dependency, fetch scripts and scheduled GitHub workflow are retained unchanged; they are no longer loaded by the homepage.

## Journal figure sources and licenses

- DUSTstreaks featured image: ground-truth panels from groups IV and V in the [project qualitative comparison figure](https://vithurshansuthakar.github.io/DUSTstreaks/images/qualitative.png), cropped side-by-side without changing the underlying annotations.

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
