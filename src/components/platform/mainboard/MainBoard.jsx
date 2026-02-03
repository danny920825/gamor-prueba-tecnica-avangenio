"use client";

import { useMemo, useState } from "react";
import CenterPromo from "./CenterPromo";
import LeftHero from "./LeftHero";
import RightSearch from "./RightSearch";

export default function MainBoard() {
  const [selected, setSelected] = useState([]);

  const selectedIds = useMemo(
    () => new Set(selected.map((s) => s.id)),
    [selected],
  );

  const addStreamer = (streamer) => {
    setSelected((prev) => {
      if (prev.some((s) => s.id === streamer.id)) return prev;
      return [...prev, streamer];
    });
  };

  const removeStreamer = (id) => {
    setSelected((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <section className="mainboard">
      <div className="mainboard__inner">
        <LeftHero />
        <CenterPromo selected={selected} onRemove={removeStreamer} />
        <RightSearch
          onAddStreamer={addStreamer}
          onRemoveStreamer={removeStreamer}
          selectedIds={selectedIds}
        />
      </div>
    </section>
  );
}
