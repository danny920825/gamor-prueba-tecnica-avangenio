"use client";

import { useStreamers } from "@/hooks/useStreamers";
import { useState } from "react";

const PLATFORMS = [
  { id: "party", label: "Party" },
  { id: "matches", label: "Matches" },
  { id: "streams", label: "Streams" },
];

export default function RightSearch({
  onAddStreamer,
  onRemoveStreamer,
  selectedIds,
}) {
  const [platform, setPlatform] = useState("party");
  const [query, setQuery] = useState("");

  const game = "cod";

  const { data: streamers, loading } = useStreamers({
    platform,
    game,
    query,
  });

  return (
    <aside className="searchRight">
      <div className="searchRight__block">
        <p className="searchRight__step">
          01. <span>Choose Platform</span>
        </p>

        <div className="pillRow">
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`pill ${platform === p.id ? "pill--active" : ""}`}
              onClick={() => setPlatform(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="searchRight__block">
        <p className="searchRight__step">
          02. <span>Searching Game</span>
        </p>

        <div className="searchCard">
          <div className="searchCard__top">
            <span className="searchCard__title">COD Warzone</span>
          </div>

          <input
            type="text"
            className="searchInput"
            placeholder="Search streamer"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <ul className="searchList">
            {loading && (
              <li className="searchItem searchItem--muted">Loading...</li>
            )}

            {!loading && streamers.length === 0 && (
              <li className="searchItem searchItem--muted">No results</li>
            )}

            {!loading &&
              streamers.map((s) => {
                const added = selectedIds?.has(s.id);

                const handleToggleStreamer = () => {
                  if (added) {
                    onRemoveStreamer?.(s.id);
                  } else {
                    onAddStreamer?.(s);
                  }
                };

                return (
                  <li key={s.id} className="searchItem">
                    <span className="searchItem__name">{s.name}</span>
                    <span className="searchItem__meta">
                      {"🙂".repeat(s.viewers)}
                    </span>

                    <button
                      type="button"
                      className={`plusBtn ${added ? "plusBtn--done" : ""}`}
                      aria-pressed={added}
                      aria-label={
                        added
                          ? `Remove ${s.name} from squad`
                          : `Add ${s.name} to squad`
                      }
                      title={added ? "Remove from squad" : "Add to squad"}
                      onClick={handleToggleStreamer}
                    >
                      {added ? "✓" : "+"}
                    </button>
                  </li>
                );
              })}
          </ul>

          <button type="button" className="btn btn-primary">
            Search Now
          </button>
        </div>
      </div>
    </aside>
  );
}
