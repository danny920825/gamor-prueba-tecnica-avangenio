"use client";

import { getStreamers } from "@/services/streamers.service";
import { useEffect, useState } from "react";

export function useStreamers({ platform, game, query }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      const result = await getStreamers({
        platform,
        game,
        query: query || "", // 👈 siempre existe
      });

      if (active) {
        setData(result);
        setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [platform, game, query]); // 👈 SIEMPRE 3, SIEMPRE EN ESTE ORDEN

  return { data, loading };
}
