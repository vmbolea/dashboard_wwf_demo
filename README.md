# 🌿 Conservation Portfolio Dashboard

An interactive, single-file HTML dashboard for visualising a global conservation project portfolio. Built as a demo for WWF-style conservation reporting.

**[Live demo →](https://vmbolea.github.io/demo_wwf/)**

---

## Features

- **Interactive map** powered by [Leaflet.js](https://leafletjs.com/) with CartoDB tiles. Each project is plotted as a circle sized by hectares, coloured by focus area and outlined by delivery status. Click any marker for a detailed popup.
- **KPI cards** — total hectares protected, species monitored, average budget utilisation and average outcome score, all updating dynamically when filters change.
- **Donut chart** — hectares breakdown by conservation area.
- **Status bars** — proportion of projects on track, at risk or off track.
- **Budget vs. Outcomes scatter plot** — quickly spot over- or under-performing projects.
- **Sortable project table** with progress bars, area pills, status indicators and direct links to project pages.
- **Area filters** — filter every panel simultaneously by Forests, Freshwater, Marine, Farming or Species.
- **Dark mode** — automatic via `prefers-color-scheme`.
- **Zero build step** — one `.html` file, no bundler, no dependencies to install.

---

## Project data

19 projects across Latin America, Africa, Asia and Europe. Highlighted Spanish projects:

| Project | Area | Status | Links |
|---|---|---|---|
| Doñana Wetlands | Freshwater | ✅ On track | [WWF España](https://www.wwf.es/nuestro_trabajo/donana/) · [Interactive demo](https://vmbolea.github.io/demo_wwf/) |
| Iberian Wolf Programme | Species | ⚠️ At risk | [WWF España](https://www.wwf.es/informate/actualidad/?70700/La-poblacion-de-lobo-en-Espana-se-estanca-por-la-persecucion-WWF-exige-su-proteccion-estricta) |

---

## File structure

```
.
├── index.html      # Main dashboard (self-contained)
├── appdata.js      # Project data & area/status config (reference)
├── style.css       # Design tokens & component styles (reference)
└── README.md
```

`appdata.js` and `style.css` are included as reference files. All data and styles are embedded directly in `index.html` for zero-dependency deployment.

---

## Usage

### Local

Just open `index.html` in any modern browser — no server required.

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
open index.html   # macOS
# or double-click index.html on Windows/Linux
```

### GitHub Pages

1. Go to **Settings → Pages** in your repository.
2. Set source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Save — your dashboard will be live at `https://<your-username>.github.io/<your-repo>/`.

---

## Tech stack

| Library | Version | Purpose |
|---|---|---|
| [Leaflet.js](https://leafletjs.com/) | 1.9.4 | Interactive map |
| [CartoDB Basemaps](https://carto.com/basemaps/) | — | Map tiles |
| [DM Sans / DM Mono](https://fonts.google.com/specimen/DM+Sans) | — | Typography |

No frameworks, no bundler, no npm.

---

## Customising the data

All project data lives in the `PROJECTS` array inside `index.html` (or in `appdata.js` if you prefer to keep them separate). Each entry follows this shape:

```js
{
  id:      1,
  country: "Brazil",
  area:    "forests",       // forests | water | marine | farming | species
  name:    "Project Name",
  ha:      48000,           // hectares achieved
  haT:     55000,           // hectares target
  sp:      28,              // species monitored
  budget:  82,              // % of budget used
  hits:    85,              // % of outcome targets met
  status:  "ok",            // ok | warn | risk
  lat:     -8,
  lon:     -55,
  url:     "https://...",   // optional — adds link in table & map popup
  url2:    "https://...",   // optional — second link (e.g. interactive demo)
}
```

---

## License

MIT — free to use and adapt.
