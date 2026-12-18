export const YOUTUBE_SHORTS: string[] = [
  "1RIc9vVgiKE",
  "YssW6bu8uA4",
  "FxHCfnM4gMc",
  "-WP6qvQ0_DE",
  "OiMb4fXK6G0",
  "hWhxAfMZf-E",
  "R-B5_cRHx-c",
  "2GMdjjfJZP0",
  "oW0x6t8_iHI",
  "8qew2L-ARao",
  "6y3iq3ChlYQ",
  "W7k5_8vNnAc",
  "WTny5IElRpg",
  "ePgv6X3phzM",
  "8ILd3giTUYY",
  "xutWV4hABVk",
  "UfcC9TCgZDU",
  "KGtgNHcfUyk",
  "qk8umZJOB_g",
  "i9xKcVt83QI",
  "YQht33xLFWA",
  "OzLP-ZANP8s",
  "v5Vikjm227Y",
  "K9__DcYg9QA",
  "kLA0aVZWu2Y",
  "ZwQtJ3clC2g",
  "mK5TqlIQZu4",
  "M4GKgeZvVj4",
  "S4gl6x3dIa8",
  "YWcd8vJazKw",
  "L0ueiH59zE4",
  "XSeIF7vGVsI",
  "WbJcoVp3CvU",
  "Oyp4eN7lIE4",
  "oRBLbs_wxGM",
  "MeI4R1N8TIg",
  "r9_0FzYxgaM",
  "zkpBgpAnVQE",
  "3AA2lLp6J3c",
  "mRPmqUqSJ4A",
  "FqnMLz6PoE8",
  "il4OS4en3cs",
  "gRHA5FdF9fQ",
  "A7CfhjfFshI",
  "pS1vZ2DX4Zo",
  "yJp74sWx9gU",
  "wYOzPgSDMDU",
  "WTwBuut8cRc"
];

export const YOUTUBE_VIDEOS: string[] = [
  "Ch-og9ECnTk",
  "pjtIXXwYCAU",
  "tVAHn9N5snE",
  "H3Ci_EQ2xQo",
  "N4PfZtd4eqs",
  "eWvc7l-x5bc",
  "d0hCJbf5McY",
  "qowqad4bkS8",
  "ZBzVF0mCY9k",
  "u5GPWCXcHoY",
  "ToQ2ofe0_h4",
  "UJAbWZz9l9s",
  "6rHaieQuzGE",
  "U-Btht26pfM",
  "kxCe89zJp6I",
  "5F_ijfUNE_Y",
  "34IsH0n0KLk",
  "IrkVKHyJZDg",
  "clP_4jWsl-w",
  "Qn8S4v6eBfk",
  "VqX8_5w5Dpo",
  "GOcS0NyZAu4",
  "niS20K1d7eo",
  "FLPn4bTHx38",
  "NF726OXJuDk",
  "j5KeUT__vU8",
  "dovjsaynPok",
  "1j_oI3sdPZ0",
  "21bbtT2miaw",
  "13XmknWTz2E"
];

export const YOUTUBE_NEWS_SHORTS: string[] = [
  "aqz-KE-bpKQ",
  "jNQXAC9IVRw",
  "M7lc1UVf-VE",
  "ysz5S6PUM-U"
];
export const NEWS_RSS_CHANNELS: string[] = [
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCqK_GSMbpiV8spgD3ZGloSw", // Coin Bureau
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCRvqjQPSeaWn-uEx-w0XOIg", // Benjamin Cowen
  "https://www.youtube." + "com/feeds/videos.xml?channel_id=UCoLj2D26_1A85F2q-C-rZLA"  // CoinDesk
];

export async function fetchLatestNewsVideoIds(): Promise<string[]> {
  try {
    const results = await Promise.all(
      NEWS_RSS_CHANNELS.map(async (feedUrl) => {
        const apiUrl =
          "https://api.rss2json." + "com/v1/api.json?rss_url=" + encodeURIComponent(feedUrl);
        const res = await fetch(apiUrl);
        if (!res.ok) return [];
        const data = await res.json();
        return (data.items || [])
          .map((item: { link?: string }) => {
            const match = item.link?.match(/[?&]v=([^&]+)/);
            return match ? match[1] : null;
          })
          .filter((id: string | null): id is string => Boolean(id));
      })
    );
    const merged = Array.from(new Set(results.flat()));
    return merged.length > 0 ? merged : YOUTUBE_NEWS_SHORTS;
  } catch {
    return YOUTUBE_NEWS_SHORTS;
  }
}

        if (!res.ok) return [];
        const data = await res.json();
        return (data.items || [])
          .map((item: { link?: string }) => {
            const match = item.link?.match(/[?&]v=([^&]+)/);
            return match ? match[1] : null;
          })
          .filter((id: string | null): id is string => Boolean(id));
      })
    );
    const merged = Array.from(new Set(results.flat()));
    return merged.length > 0 ? merged : YOUTUBE_NEWS_SHORTS;
  } catch {
    return YOUTUBE_NEWS_SHORTS;
  }
}
