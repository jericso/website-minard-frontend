// MinardMap.jsx: Napoleon's 1812 march after Minard, with clickable stops tied to scenes in War and Peace.
// Props:
//   endpoint     POST route served by passages.js (default "/api/passages")
//   onUseInChat  optional (scene, stop) => void. When given, each scene gets an "Ask the chat" button
//                so you can prefill the chat input and filter instead of showing passages here.
import { useMemo, useState } from "react";
import stops from "./hotspots.json";
import {
  ADVANCE, RETREAT, CITIES, MAX_MEN, ADVANCE_LABELS, RETREAT_LABELS, RIVERS,
} from "./minard.js";
import "./MinardMap.css";

const LON0 = 23.2, LAT1 = 56.45, S = 108, PADX = 30, PADY = 20;
const COS = Math.cos((55 * Math.PI) / 180);
const X = (lon) => PADX + (lon - LON0) * COS * S;
const Y = (lat) => PADY + (LAT1 - lat) * S;
const PX_PER_MAN = 24 / MAX_MEN;
const bandWidth = (men) => Math.max(0.9, men * PX_PER_MAN);

const TOLSTOY_TEXT = "https://www.marxists.org/archive/tolstoy/1869/war-and-peace/index.html";

function Band({ points, className }) {
  return (
    <g className={className}>
      {points.slice(1).map((b, i) => {
        const a = points[i];
        return (
          <line
            key={i}
            x1={X(a[0])} y1={Y(a[1])} x2={X(b[0])} y2={Y(b[1])}
            strokeWidth={bandWidth((a[2] + b[2]) / 2)}
          />
        );
      })}
    </g>
  );
}

function kilo(n) {
  return (n / 1000).toFixed(n % 1000 ? 1 : 0) + "k";
}

function chapterLabel(scene) {
  if (!scene.chapters) return `Book ${scene.book}`;
  const [from, to] = scene.chapters;
  if (from === to) return `Book ${scene.book}, chapter ${from}`;
  return `Book ${scene.book}, chapters ${from}\u2013${to}`;
}

function scopeNote(scene, scope) {
  if (scope === "chapters") return `Searched ${chapterLabel(scene)}.`;
  if (scope === "book") {
    return scene.chapters
      ? `Too few matches in those chapters, so this searched all of Book ${scene.book}.`
      : `Searched all of Book ${scene.book}.`;
  }
  return "Searched the whole novel.";
}

export default function MinardMap({ endpoint = "/api/passages", onUseInChat }) {
  const [selectedId, setSelectedId] = useState("moscow");
  const [results, setResults] = useState({}); // key -> { status, passages, scope, message }
  const stop = stops.find((s) => s.id === selectedId);

  const rivers = useMemo(
    () => RIVERS.map(([a, b, c, d, e, f]) => `M${X(a)},${Y(b)} Q${X(c)},${Y(d)} ${X(e)},${Y(f)}`),
    []
  );

  async function ask(key, scene) {
    setResults((r) => ({ ...r, [key]: { status: "loading" } }));
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: scene.q,
          k: 4,
          filter: {
            book: scene.book,
            chapterFrom: scene.chapters ? scene.chapters[0] : null,
            chapterTo: scene.chapters ? scene.chapters[1] : null,
          },
        }),
      });
      if (!res.ok) {
        const msg = res.status === 429 ? "Too many searches. Wait a minute and try again."
          : `The search returned status ${res.status}.`;
        throw new Error(msg);
      }
      const data = await res.json();
      setResults((r) => ({ ...r, [key]: { status: "done", passages: data.passages || [], scope: data.scope } }));
    } catch (err) {
      setResults((r) => ({ ...r, [key]: { status: "error", message: err.message } }));
    }
  }

  return (
    <div className="mm">
      <div className="mm-legend" aria-hidden="true">
        <span><i className="mm-sw mm-adv" />Advance to Moscow</span>
        <span><i className="mm-sw mm-ret" />Retreat</span>
        <span>Band thickness: 100,000 men = <b>{Math.round(100000 * PX_PER_MAN)} px</b></span>
      </div>

      <div className="mm-mapbox">
        <svg
          viewBox="0 0 960 330"
          role="group"
          aria-label="Map of Napoleon's 1812 advance and retreat. Use the list of stops below to move between cities."
        >
          {rivers.map((d, i) => <path key={i} className="mm-river" d={d} />)}
          <Band points={ADVANCE} className="mm-adv-band" />
          <Band points={RETREAT} className="mm-ret-band" />

          {ADVANCE_LABELS.map(([i, dy]) => (
            <text key={"a" + i} className="mm-bandlabel" x={X(ADVANCE[i][0])} y={Y(ADVANCE[i][1]) + dy} textAnchor="middle">
              {kilo(ADVANCE[i][2])}
            </text>
          ))}
          {RETREAT_LABELS.map(([i, dy]) => (
            <text key={"r" + i} className="mm-bandlabel" x={X(RETREAT[i][0])} y={Y(RETREAT[i][1]) + dy} textAnchor="middle">
              {kilo(RETREAT[i][2])}
            </text>
          ))}

          {CITIES.map(([name, lon, lat, pos]) => (
            <text key={name} className="mm-cityname" x={X(lon)} y={Y(lat) + (pos === "above" ? -20 : 28)} textAnchor="middle">
              {name}
            </text>
          ))}

          {stops.map((s) => (
            <g
              key={s.id}
              className={"mm-hot" + (s.id === selectedId ? " mm-sel" : "")}
              tabIndex={0}
              role="button"
              aria-label={`Show the scenes at ${s.name}`}
              onClick={() => setSelectedId(s.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelectedId(s.id); }
              }}
            >
              <circle className="mm-halo" cx={X(s.lon)} cy={Y(s.lat)} r={17} />
              <circle className="mm-ring" cx={X(s.lon)} cy={Y(s.lat)} r={7} />
            </g>
          ))}
        </svg>
      </div>

      <ul className="mm-stops">
        {stops.map((s) => (
          <li key={s.id}>
            <button type="button" aria-pressed={s.id === selectedId} onClick={() => setSelectedId(s.id)}>
              {s.name}
            </button>
          </li>
        ))}
      </ul>

      <section className="mm-panel" aria-live="polite">
        <h2>{stop.name}</h2>
        <p className="mm-army">{stop.army}</p>

        {stop.scenes.map((scene, i) => {
          const key = `${stop.id}:${i}`;
          const r = results[key];
          return (
            <div className="mm-scene" key={key}>
              <div className="mm-where">{chapterLabel(scene)}</div>
              <h3>{scene.title}</h3>
              <p>{scene.gist}</p>
              <div className="mm-actions">
                <button type="button" className="mm-ask" onClick={() => ask(key, scene)} disabled={r?.status === "loading"}>
                  {r?.status === "loading" ? "Searching\u2026" : "Find passages"}
                </button>
                {onUseInChat && (
                  <button type="button" className="mm-ask mm-alt" onClick={() => onUseInChat(scene, stop)}>
                    Ask the chat
                  </button>
                )}
              </div>
              <div className="mm-out">
                {r?.status === "error" && <p role="alert">{r.message}</p>}
                {r?.status === "done" && (
                  <>
                    <p className="mm-scope">{scopeNote(scene, r.scope)}</p>
                    {r.passages.length === 0 && <p>No passages came back for this scene.</p>}
                    {r.passages.map((p) => (
                      <blockquote key={p.chunkIndex}>
                        {p.text}
                        <span className="mm-src">
                          {[p.part, p.chapter].filter(Boolean).join(" \u00b7 ") + " \u00b7 match " + p.score.toFixed(2)}
                        </span>
                      </blockquote>
                    ))}
                  </>
                )}
              </div>
            </div>
          );
        })}

        {stop.note && <p className="mm-army mm-note">{stop.note}</p>}
        <div className="mm-links">
          <a href={TOLSTOY_TEXT} target="_blank" rel="noopener noreferrer">Full text (Tolstoy Archive)</a>
        </div>
      </section>

      <div className="mm-foot">
        <p>
          Army sizes are the figures printed on Minard's chart for the main army (the Oudinot and MacDonald
          flank corps are left out). City coordinates are approximate. Borodino is not on Minard's chart; it
          is added here because the novel's central battle is fought there.
        </p>
        <p>
          Chapter ranges are approximate guides to where each scene sits, and can differ between
          translations.
        </p>
      </div>
    </div>
  );
}
