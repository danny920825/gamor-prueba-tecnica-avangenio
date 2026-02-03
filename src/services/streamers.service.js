import { streamers } from "@/data/streamers.data";

export async function getStreamers(params = {}) {
  const { platform, game, query } = params;

  // ⚠️ Simulamos async como si fuera una API real
  await new Promise((r) => setTimeout(r, 200));

  let result = [...streamers];

  if (platform) {
    result = result.filter((s) => s.platform === platform);
  }

  if (game) {
    result = result.filter((s) => s.game === game);
  }

  if (query) {
    const q = query.toLowerCase();
    result = result.filter((s) => s.name.toLowerCase().includes(q));
  }

  return result;
}
