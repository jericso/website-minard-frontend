# Minard's War and Peace Frontend

Follow Napoleon's 1812 march on a map based on Charles Minard's famous chart, and read the passages of Tolstoy's *War and Peace* set at each stop.

**[Live demo](https://minard.prolegoma.com)** · [Backend code](https://github.com/jericso/website-minard-backend) · [Ingestion pipeline code](https://github.com/jericso/ai-rag-ingestion-pipeline)

![Map of Napoleon's advance and retreat, with Borodino selected](docs/screenshot.png)

Built with React and Vite. The map is plain SVG, with no charting or mapping library.

## What it does

- **Shows the army shrinking.** As in Minard's chart, the band is as thick as the army is large: 422,000 men cross into Russia, and 4,000 return.
- **Links places to scenes.** Each of the ten stops lists the scenes set there, with a short summary and chapter references.
- **Finds the passages.** "Find passages" searches the novel by meaning, not keywords, and shows the closest matches with their book, chapter and score.

## How it works

```mermaid
flowchart LR
    route["minard.js<br/>route and army sizes"] --> map["SVG map"]
    scenes["hotspots.json<br/>stops and scenes"] --> map
    scenes --> panel["Scene panel"]
    map -->|pick a city| panel
    panel -->|Find passages| api["/api/passages"]
    api -->|matching passages| panel
```

- **The data is separate from the drawing.** The route and army sizes are in `minard.js`, and the cities, scenes and search queries are in `hotspots.json`. Adding a stop or scene means editing data, not components.
- **The map works without a mouse.** Stops can be reached and selected from the keyboard, and the same cities are listed as buttons below the map.
- **Visitors see what was searched.** If a scene's chapters have no matches, the search widens to the whole book and the page says so.
- **The page and API share an address.** Requests go to `/api/passages` on the same site, so no CORS setup is needed.

For how the novel is split, stored and searched, see the [backend README](https://github.com/jericso/website-minard-backend#readme).

## Running it locally

```bash
npm install
npm run dev
```

In development, requests to `/api` go to the live backend, so you don't need to run your own. Searches count toward its limit of 25 per 15 minutes. To use a local backend, change the proxy target in `vite.config.js`.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run lint` | Checks the code with ESLint |

`VITE_PASSAGES_URL` sets the search address. It defaults to `/api/passages`.

## About the data

- Army sizes are the figures on Minard's chart for the main army. The two flank corps are left out.
- City positions are approximate.
- Borodino isn't on Minard's chart. It's included because the novel's central battle takes place there.
- Chapter ranges are approximate and can differ between translations.
