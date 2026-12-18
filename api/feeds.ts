export const config = { runtime: "edge" };

const ENTERTAINMENT_FEEDS = [
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCX6OQ3DkcsbYNE6H8uQQuVA", // MrBeast
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCY1kMZp36IQSyNx_9h4mpCg", // Mark Rober
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UC295-Dw_tDNtZXFeAPAW6Aw"  // 5-Minute Crafts
];

const EDUCATIONAL_FEEDS = [
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCsXVk37bltHxD1rDPwtNM8Q", // Kurzgesagt
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCHnyfMqiRRG1u-2MsSQLbXA", // Veritasium
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCqK_GSMbpiV8spgD3ZGloSw"  // Coin Bureau
];

async function pullIds(urls: string[]): Promise<string[]> {
  const lists = await Promise.all(
    urls.map(async (u) => {
      try {
        const res = await fetch(u);
        if (!res.ok) return [];
        const xml = await res.text();
        return Array.from(xml.matchAll(/<yt:videoId>([^<]+)<\/yt:videoId>/g)).map((m) => m[1]);
      } catch {
        return [];
      }
    })
  );
  return Array.from(new Set(lists.flat())).filter(Boolean);
}

export default async function handler() {
  const [entertainment, educational] = await Promise.all([
    pullIds(ENTERTAINMENT_FEEDS),
    pullIds(EDUCATIONAL_FEEDS),
  ]);

  return new Response(JSON.stringify({ entertainment, educational }), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
