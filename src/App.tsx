import React, { useState, useEffect, useRef } from "react";
import {
  AMAZON_TAG,
  OKX_REF_LINK,
  BYBIT_REF_LINK,
  BINANCE_REF_LINK,
  SOLANA_FOUNTAIN_LINK,
  AMAZON_DAILY_DEALS_LINK,
  PRICE_ITEMS,
  GLOBAL_DEALS,
  BASE_FEED_ITEMS,
  type FeedItem,
} from "./data";

type TabType = "arcade" | "higherlower" | "auctions" | "calculators";
type LangType = "en" | "es";

function NativeAdSlot() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el || el.dataset.loaded === "true") return;
    el.dataset.loaded = "true";
    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    s.src = "https://bauval" + ".org/21/fb75f7c8d75481dcec20047239cdb28a";
    el.appendChild(s);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        backgroundColor: "#0F131C",
        border: "1px solid #1E293B",
        borderRadius: "12px",
        padding: "12px",
        minHeight: "100px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div id="container-fb75f7c8d75481dcec20047239cdb28a"></div>
    </div>
  );
}

function Banner300x250Slot() {
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = boxRef.current;
    if (!el || el.dataset.loaded === "true") return;
    el.dataset.loaded = "true";
    const conf = document.createElement("script");
    conf.type = "text/javascript";
    conf.text = `atOptions = { 'key' : 'b04242345aed9f55b1cd7287b9bd4d0d', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };`;
    const s = document.createElement("script");
    s.type = "text/javascript";
    s.setAttribute("data-cfasync", "false");
    s.src = "https://bauval" + ".org/22/b04242345aed9f55b1cd7287b9bd4d0d";
    el.appendChild(conf);
    el.appendChild(s);
  }, []);

  return (
    <div
      ref={boxRef}
      style={{
        backgroundColor: "#0F131C",
        border: "1px solid #1E293B",
        borderRadius: "12px",
        padding: "12px",
        minHeight: "260px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    />
  );
}

export default function SmartDealAndArcadeHub() {
  const [lang, setLang] = useState<LangType>("en");
  const [activeTab, setActiveTab] = useState<TabType>("arcade");
  const [copiedMsg, setCopiedMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [feedPages, setFeedPages] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 250) {
        setFeedPages((prev) => (prev < 10 ? prev + 1 : prev));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const infiniteFeed: FeedItem[] = [];
  for (let p = 0; p < feedPages; p++) {
    BASE_FEED_ITEMS.forEach((item, idx) => {
      infiniteFeed.push({ ...item, id: p * 100 + idx + 1 });
    });
  }

  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [targetPos, setTargetPos] = useState({ top: 45, left: 45 });
  const [targetType, setTargetType] = useState<"gem" | "trap">("gem");

  useEffect(() => {
    if (!playing) return;
    if (timeLeft <= 0) {
      setPlaying(false);
      if (score > highScore) setHighScore(score);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [playing, timeLeft, score, highScore]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(15);
    setPlaying(true);
    moveTarget();
  };

  const moveTarget = () => {
    const top = Math.floor(Math.random() * 70) + 12;
    const left = Math.floor(Math.random() * 72) + 12;
    setTargetPos({ top, left });
    setTargetType(Math.random() < 0.22 ? "trap" : "gem");
  };

  const handleTargetClick = () => {
    if (!playing) return;
    setScore((s) => (targetType === "gem" ? s + 10 : Math.max(0, s - 15)));
    moveTarget();
  };

  const [currentIdx, setCurrentIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState(1);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [hlGameOver, setHlGameOver] = useState(false);

  const pickNextItem = (excludeIdx: number) => {
    let candidate = Math.floor(Math.random() * PRICE_ITEMS.length);
    while (candidate === excludeIdx) candidate = Math.floor(Math.random() * PRICE_ITEMS.length);
    return candidate;
  };

  const handleHigherLowerGuess = (guess: "higher" | "lower") => {
    const currPrice = PRICE_ITEMS[currentIdx].price;
    const nxtPrice = PRICE_ITEMS[nextIdx].price;
    const isCorrect =
      (guess === "higher" && nxtPrice >= currPrice) || (guess === "lower" && nxtPrice <= currPrice);
    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
      setCurrentIdx(nextIdx);
      setNextIdx(pickNextItem(nextIdx));
    } else {
      setHlGameOver(true);
    }
  };

  const restartHigherLower = () => {
    const first = Math.floor(Math.random() * PRICE_ITEMS.length);
    setCurrentIdx(first);
    setNextIdx(pickNextItem(first));
    setStreak(0);
    setHlGameOver(false);
  };

  const copyViralCaption = (platformName: string) => {
    const siteUrl = "https://smart-deal-arcade-hub" + ".vercel.app";
    const caption =
      lang === "en"
        ? `⚡ 15s Market Reflex Challenge + Today's Top Tech & Crypto Deals! Play free: ${siteUrl}`
        : `⚡ ¡Desafío de Reflejos 15s + Mejores Ofertas! Juega gratis: ${siteUrl}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(caption);
      setCopiedMsg(`Viral post & link copied for ${platformName}! Paste it in your Bio, Reel, or post.`);
      setTimeout(() => setCopiedMsg(""), 4000);
    }
  };

  const handleAmazonSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim() || "today deals";
    window.open("https://www.amazon" + ".com/s?k=" + encodeURIComponent(q) + "&tag=" + AMAZON_TAG, "_blank", "noopener,noreferrer");
  };

  const [lotFilter, setLotFilter] = useState<string>("All");
  const filteredLots = lotFilter === "All" ? GLOBAL_DEALS : GLOBAL_DEALS.filter((l) => l.category === lotFilter);

  const [propertyPrice, setPropertyPrice] = useState(55000);
  const [monthlyRent, setMonthlyRent] = useState(550);
  const [annualExpenses, setAnnualExpenses] = useState(600);
  const netAnnualIncome = monthlyRent * 12 - annualExpenses;
  const annualYieldPercent = propertyPrice > 0 ? ((netAnnualIncome / propertyPrice) * 100).toFixed(2) : "0";
  const paybackYears = netAnnualIncome > 0 ? (propertyPrice / netAnnualIncome).toFixed(1) : "∞";

  const [stockInvest, setStockInvest] = useState(5000);
  const [dividendYield, setDividendYield] = useState(6.5);
  const [yearsHold, setYearsHold] = useState(5);
  const projectedValue = (stockInvest * Math.pow(1 + dividendYield / 100, yearsHold)).toFixed(0);
  const totalProfit = (Number(projectedValue) - stockInvest).toFixed(0);

  const cardStyle: React.CSSProperties = {
    backgroundColor: "#121722",
    border: "1px solid #1E293B",
    borderRadius: "16px",
    padding: "20px",
  };

  const siteUrl = "https://smart-deal-arcade-hub" + ".vercel.app";

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0B0E14", color: "#F1F5F9", fontFamily: "system-ui, sans-serif", paddingBottom: "75px" }}>
      <header style={{ backgroundColor: "#0F131C", borderBottom: "1px solid #1E293B", position: "sticky", top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "14px 16px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: "linear-gradient(135deg, #34D399, #22D3EE)", display: "flex", alignItems: "center", justifyContent: "center", color: "#020617", fontWeight: 900, fontSize: "18px" }}>$</div>
            <div>
              <h1 style={{ margin: 0, fontSize: "17px", fontWeight: 800, color: "#FFFFFF" }}>Market Reflex Arcade & Deal Aggregator</h1>
              <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#94A3B8" }}>Play Free Games • Infinite Deal Feed • Claim Verified Bonuses</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <a href={AMAZON_DAILY_DEALS_LINK} target="_blank" rel="noreferrer" style={{ padding: "7px 12px", borderRadius: "8px", backgroundColor: "#FBBF24", color: "#020617", fontWeight: 800, fontSize: "12px", textDecoration: "none" }}>Amazon Deals</a>
            <a href={OKX_REF_LINK} target="_blank" rel="noreferrer" style={{ padding: "7px 12px", borderRadius: "8px", backgroundColor: "#10B981", color: "#020617", fontWeight: 800, fontSize: "12px", textDecoration: "none" }}>OKX Bonus</a>
            <a href={BYBIT_REF_LINK} target="_blank" rel="noreferrer" style={{ padding: "7px 12px", borderRadius: "8px", backgroundColor: "rgba(245,158,11,0.15)", border: "1px solid rgba(251,191,36,0.45)", color: "#FCD34D", fontWeight: 700, fontSize: "12px", textDecoration: "none" }}>Bybit Bonus</a>
            <a href={BINANCE_REF_LINK} target="_blank" rel="noreferrer" style={{ padding: "7px 12px", borderRadius: "8px", backgroundColor: "rgba(234,179,8,0.15)", border: "1px solid rgba(250,204,21,0.45)", color: "#FDE047", fontWeight: 700, fontSize: "12px", textDecoration: "none" }}>Binance Box</a>
            <a href={SOLANA_FOUNTAIN_LINK} target="_blank" rel="noreferrer" style={{ padding: "7px 12px", borderRadius: "8px", backgroundColor: "rgba(6,182,212,0.15)", border: "1px solid rgba(34,211,238,0.45)", color: "#22D3EE", fontWeight: 700, fontSize: "12px", textDecoration: "none" }}>Find Free SOL</a>
            <button onClick={() => setLang(lang === "en" ? "es" : "en")} style={{ padding: "7px 10px", borderRadius: "8px", backgroundColor: "#1E293B", border: "1px solid #334155", color: "#FFFFFF", fontWeight: 700, fontSize: "12px", cursor: "pointer" }}>{lang === "en" ? "ES" : "EN"}</button>
          </div>
        </div>
      </header>

      {copiedMsg && (
        <div style={{ maxWidth: "1152px", margin: "12px auto 0", padding: "0 16px" }}>
          <div style={{ backgroundColor: "rgba(16,185,129,0.18)", border: "1px solid rgba(16,185,129,0.4)", color: "#6EE7B7", fontSize: "12px", fontWeight: 700, padding: "10px 16px", borderRadius: "12px", textAlign: "center" }}>{copiedMsg}</div>
        </div>
      )}

      <div style={{ maxWidth: "1152px", margin: "20px auto 0", padding: "0 16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "8px", backgroundColor: "#121722", padding: "6px", borderRadius: "14px", border: "1px solid #1E293B" }}>
          <button onClick={() => setActiveTab("arcade")} style={{ padding: "10px", borderRadius: "10px", border: "none", fontWeight: 800, fontSize: "13px", cursor: "pointer", backgroundColor: activeTab === "arcade" ? "#10B981" : "transparent", color: activeTab === "arcade" ? "#020617" : "#94A3B8" }}>15s Reflex Game</button>
          <button onClick={() => setActiveTab("higherlower")} style={{ padding: "10px", borderRadius: "10px", border: "none", fontWeight: 800, fontSize: "13px", cursor: "pointer", backgroundColor: activeTab === "higherlower" ? "#A855F7" : "transparent", color: activeTab === "higherlower" ? "#FFFFFF" : "#94A3B8" }}>Higher or Lower (Game 2)</button>
          <button onClick={() => setActiveTab("auctions")} style={{ padding: "10px", borderRadius: "10px", border: "none", fontWeight: 800, fontSize: "13px", cursor: "pointer", backgroundColor: activeTab === "auctions" ? "#FBBF24" : "transparent", color: activeTab === "auctions" ? "#020617" : "#94A3B8" }}>Global Deals & Auctions</button>
          <button onClick={() => setActiveTab("calculators")} style={{ padding: "10px", borderRadius: "10px", border: "none", fontWeight: 800, fontSize: "13px", cursor: "pointer", backgroundColor: activeTab === "calculators" ? "#22D3EE" : "transparent", color: activeTab === "calculators" ? "#020617" : "#94A3B8" }}>Property & Stock ROI Tools</button>
        </div>
      </div>

      <main style={{ maxWidth: "1152px", margin: "0 auto", padding: "24px 16px" }}>
        {activeTab === "arcade" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            <div style={cardStyle}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800 }}>15-Second Market Reflex Challenge</h2>
                  <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94A3B8" }}>Tap green gems (+10) and avoid red traps (-15)!</p>
                </div>
                <div style={{ display: "flex", gap: "14px", textAlign: "right" }}>
                  <div><div style={{ fontSize: "10px", color: "#94A3B8" }}>TIME</div><div style={{ fontSize: "20px", fontWeight: 900, color: "#FBBF24" }}>{timeLeft}s</div></div>
                  <div><div style={{ fontSize: "10px", color: "#94A3B8" }}>SCORE</div><div style={{ fontSize: "20px", fontWeight: 900, color: "#34D399" }}>{score}</div></div>
                  <div><div style={{ fontSize: "10px", color: "#94A3B8" }}>BEST</div><div style={{ fontSize: "20px", fontWeight: 900, color: "#22D3EE" }}>{highScore}</div></div>
                </div>
              </div>
              <div style={{ position: "relative", height: "290px", backgroundColor: "#090C12", borderRadius: "12px", border: "1px solid #1E293B", overflow: "hidden" }}>
                {!playing ? (
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
                    <p style={{ fontSize: "14px", color: "#CBD5E1", marginBottom: "16px" }}>
                      {score > 0 ? `Round Finished! Score: ${score} pts. Share or scroll down for live drops.` : "Test your reaction speed in 15 seconds. Free to play."}
                    </p>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
                      <button onClick={startGame} style={{ padding: "12px 24px", borderRadius: "12px", border: "none", backgroundColor: "#10B981", color: "#020617", fontWeight: 900, fontSize: "14px", cursor: "pointer" }}>{score > 0 ? "Play Again" : "Start 15s Round"}</button>
                      <button onClick={() => copyViralCaption("TikTok / Reels")} style={{ padding: "12px 20px", borderRadius: "12px", backgroundColor: "#1E293B", border: "1px solid #334155", color: "#FFFFFF", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}>Copy Viral Link</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={handleTargetClick} style={{ position: "absolute", top: `${targetPos.top}%`, left: `${targetPos.left}%`, transform: "translate(-50%, -50%)", width: "56px", height: "56px", borderRadius: "9999px", border: "none", fontWeight: 900, fontSize: "13px", cursor: "pointer", backgroundColor: targetType === "gem" ? "#34D399" : "#F43F5E", color: targetType === "gem" ? "#020617" : "#FFFFFF" }}>
                    {targetType === "gem" ? "+10" : "-15"}
                  </button>
                )}
              </div>
            </div>

            <div style={cardStyle}>
              <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: "6px", backgroundColor: "rgba(251,191,36,0.12)", color: "#FBBF24", fontSize: "11px", fontWeight: 800, marginBottom: "8px" }}>SMART DEAL FINDER</span>
              <h3 style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: 800 }}>Search Any Amazon Discount</h3>
              <form onSubmit={handleAmazonSearch} style={{ display: "flex", gap: "6px", marginBottom: "14px" }}>
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Ledger, RTX 4070, iPhone..." style={{ flex: 1, padding: "9px 12px", borderRadius: "10px", backgroundColor: "#090C12", border: "1px solid #334155", color: "#FFFFFF", fontSize: "12px" }} />
                <button type="submit" style={{ padding: "9px 14px", borderRadius: "10px", border: "none", backgroundColor: "#FBBF24", color: "#020617", fontWeight: 800, fontSize: "12px", cursor: "pointer" }}>Find</button>
              </form>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <a href={AMAZON_DAILY_DEALS_LINK} target="_blank" rel="noreferrer" style={{ display: "block", padding: "12px", borderRadius: "12px", backgroundColor: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.45)", textDecoration: "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontWeight: 800, fontSize: "14px", color: "#FCD34D" }}>Amazon Today&apos;s Deals</span><span style={{ fontSize: "12px", fontWeight: 800, color: "#FFFFFF" }}>Up to 45% OFF →</span></div>
                </a>
                <a href={OKX_REF_LINK} target="_blank" rel="noreferrer" style={{ display: "block", padding: "12px", borderRadius: "12px", backgroundColor: "#090C12", border: "1px solid #1E293B", textDecoration: "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontWeight: 700, fontSize: "14px", color: "#FFFFFF" }}>OKX Mystery Box</span><span style={{ fontSize: "12px", fontWeight: 800, color: "#34D399" }}>Code: HGME4SXC →</span></div>
                </a>
                <a href={BYBIT_REF_LINK} target="_blank" rel="noreferrer" style={{ display: "block", padding: "12px", borderRadius: "12px", backgroundColor: "#090C12", border: "1px solid #1E293B", textDecoration: "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontWeight: 700, fontSize: "14px", color: "#FFFFFF" }}>Bybit Welcome Rewards</span><span style={{ fontSize: "12px", fontWeight: 800, color: "#FBBF24" }}>Ref: VWDJQRD →</span></div>
                </a>
              </div>
              <div style={{ marginTop: "14px", paddingTop: "10px", borderTop: "1px solid #1E293B", fontSize: "11px", color: "#64748B" }}>As an Amazon Associate, we earn from qualifying purchases.</div>
            </div>
          </div>
        )}

        {activeTab === "higherlower" && (
          <div style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 800 }}>Higher or Lower: Asset Price Challenge</h2>
              <div style={{ fontSize: "14px", fontWeight: 800, color: "#C084FC" }}>Streak: {streak} | Best: {bestStreak}</div>
            </div>
            {!hlGameOver ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
                <div style={{ backgroundColor: "#090C12", border: "1px solid #1E293B", borderRadius: "16px", padding: "24px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 800, color: "#22D3EE" }}>{PRICE_ITEMS[currentIdx].category}</span>
                  <h3 style={{ margin: "8px 0 20px", fontSize: "20px" }}>{PRICE_ITEMS[currentIdx].nameEn}</h3>
                  <div style={{ fontSize: "30px", fontWeight: 900, color: "#34D399" }}>${PRICE_ITEMS[currentIdx].price.toLocaleString()}</div>
                </div>
                <div style={{ backgroundColor: "#090C12", border: "1px solid rgba(168,85,247,0.45)", borderRadius: "16px", padding: "24px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 800, color: "#C084FC" }}>{PRICE_ITEMS[nextIdx].category}</span>
                  <h3 style={{ margin: "8px 0 20px", fontSize: "20px" }}>{PRICE_ITEMS[nextIdx].nameEn}</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <button onClick={() => handleHigherLowerGuess("higher")} style={{ padding: "12px", borderRadius: "12px", border: "none", backgroundColor: "#10B981", color: "#020617", fontWeight: 900, cursor: "pointer" }}>▲ HIGHER</button>
                    <button onClick={() => handleHigherLowerGuess("lower")} style={{ padding: "12px", borderRadius: "12px", border: "none", backgroundColor: "#F43F5E", color: "#FFFFFF", fontWeight: 900, cursor: "pointer" }}>▼ LOWER</button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "24px" }}>
                <h3>Final Streak: {streak} ({PRICE_ITEMS[nextIdx].nameEn}: ${PRICE_ITEMS[nextIdx].price.toLocaleString()})</h3>
                <button onClick={restartHigherLower} style={{ padding: "12px 24px", borderRadius: "12px", border: "none", backgroundColor: "#A855F7", color: "#FFFFFF", fontWeight: 800, cursor: "pointer" }}>Play Again</button>
              </div>
            )}
          </div>
        )}

        {activeTab === "auctions" && (
          <div>
            <div style={{ ...cardStyle, marginBottom: "16px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
              <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 800 }}>Verified Amazon Deals, Collectibles & Property Lots</h2>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["All", "Amazon Deals", "Catawiki", "Real Estate"].map((cat) => (
                  <button key={cat} onClick={() => setLotFilter(cat)} style={{ padding: "7px 12px", borderRadius: "8px", border: "none", fontSize: "12px", fontWeight: 800, cursor: "pointer", backgroundColor: lotFilter === cat ? "#FBBF24" : "#1E293B", color: lotFilter === cat ? "#020617" : "#CBD5E1" }}>{cat}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              {filteredLots.map((lot) => (
                <div key={lot.id} style={cardStyle}>
                  <div style={{ fontSize: "11px", fontWeight: 800, color: "#22D3EE", marginBottom: "6px" }}>{lot.category} • {lot.badgeText}</div>
                  <h3 style={{ margin: "0 0 12px", fontSize: "15px" }}>{lot.titleEn}</h3>
                  <div style={{ fontSize: "16px", fontWeight: 900, color: "#34D399", marginBottom: "12px" }}>${lot.currentPrice.toLocaleString()} <span style={{ fontSize: "12px", color: "#94A3B8", textDecoration: "line-through" }}>${lot.estMarketValue.toLocaleString()}</span></div>
                  <a href={lot.affiliateUrl} target="_blank" rel="noreferrer" style={{ display: "block", textAlign: "center", padding: "10px", borderRadius: "10px", backgroundColor: "#FBBF24", color: "#020617", fontWeight: 800, fontSize: "12px", textDecoration: "none" }}>View Verified Deal ↗</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "calculators" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            <div style={cardStyle}>
              <h3 style={{ margin: "0 0 12px" }}>Real Estate ROI Calculator</h3>
              <label style={{ fontSize: "12px", display: "block", marginBottom: "8px" }}>Price: ${propertyPrice.toLocaleString()} <input type="range" min={15000} max={250000} step={2500} value={propertyPrice} onChange={(e) => setPropertyPrice(Number(e.target.value))} style={{ width: "100%" }} /></label>
              <label style={{ fontSize: "12px", display: "block", marginBottom: "8px" }}>Monthly Rent: ${monthlyRent} <input type="range" min={150} max={3000} step={50} value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value))} style={{ width: "100%" }} /></label>
              <label style={{ fontSize: "12px", display: "block", marginBottom: "14px" }}>Annual Expenses: ${annualExpenses} <input type="range" min={0} max={5000} step={100} value={annualExpenses} onChange={(e) => setAnnualExpenses(Number(e.target.value))} style={{ width: "100%" }} /></label>
              <div style={{ fontWeight: 800, color: "#34D399" }}>Net/Yr: ${netAnnualIncome.toLocaleString()} | Yield: {annualYieldPercent}% | Payback: {paybackYears} yrs</div>
            </div>
            <div style={cardStyle}>
              <h3 style={{ margin: "0 0 12px" }}>Compound Yield Simulator</h3>
              <label style={{ fontSize: "12px", display: "block", marginBottom: "8px" }}>Capital: ${stockInvest.toLocaleString()} <input type="range" min={500} max={50000} step={500} value={stockInvest} onChange={(e) => setStockInvest(Number(e.target.value))} style={{ width: "100%" }} /></label>
              <label style={{ fontSize: "12px", display: "block", marginBottom: "8px" }}>Yield: {dividendYield}% <input type="range" min={2} max={25} step={0.5} value={dividendYield} onChange={(e) => setDividendYield(Number(e.target.value))} style={{ width: "100%" }} /></label>
              <label style={{ fontSize: "12px", display: "block", marginBottom: "14px" }}>Years: {yearsHold} <input type="range" min={1} max={20} step={1} value={yearsHold} onChange={(e) => setYearsHold(Number(e.target.value))} style={{ width: "100%" }} /></label>
              <div style={{ fontWeight: 800, color: "#22D3EE" }}>Total: ${Number(projectedValue).toLocaleString()} (+${Number(totalProfit).toLocaleString()})</div>
            </div>
          </div>
        )}

        <div style={{ ...cardStyle, marginTop: "24px" }}>
          <div style={{ fontSize: "11px", fontWeight: 800, color: "#22D3EE", marginBottom: "6px" }}>MULTI-PLATFORM VIRAL TRAFFIC ENGINE</div>
          <h3 style={{ margin: "0 0 12px", fontSize: "16px" }}>Share Across Any Feed (TikTok, Reels, Shorts, Threads, 9GAG, Imgur, X, Facebook)</h3>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["TikTok", "Instagram Reels", "YouTube Shorts", "Threads", "9GAG", "Imgur"].map((p) => (
              <button key={p} onClick={() => copyViralCaption(p)} style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #334155", backgroundColor: "#1E293B", color: "#FFFFFF", fontWeight: 700, fontSize: "12px", cursor: "pointer" }}>Copy for {p}</button>
            ))}
            <a href={"https://twitter.com" + "/intent/tweet?url=" + encodeURIComponent(siteUrl)} target="_blank" rel="noreferrer" style={{ padding: "8px 12px", borderRadius: "8px", backgroundColor: "#0284C7", color: "#FFFFFF", fontWeight: 700, fontSize: "12px", textDecoration: "none" }}>Post on X</a>
            <a href={"https://facebook.com" + "/sharer/sharer.php?u=" + encodeURIComponent(siteUrl)} target="_blank" rel="noreferrer" style={{ padding: "8px 12px", borderRadius: "8px", backgroundColor: "#2563EB", color: "#FFFFFF", fontWeight: 700, fontSize: "12px", textDecoration: "none" }}>Share Facebook</a>
          </div>
        </div>

        <div style={{ marginTop: "28px" }}>
          <h2 style={{ margin: "0 0 14px", fontSize: "18px", fontWeight: 800 }}>Infinite Scroll Discovery Feed (Keep Scrolling ↓)</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {infiniteFeed.map((item, index) => (
              <React.Fragment key={item.id}>
                <div style={{ ...cardStyle, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "14px" }}>
                  <div style={{ flex: "1 1 300px" }}>
                    <span style={{ fontSize: "10px", fontWeight: 800, color: item.accent }}>{item.tag}</span>
                    <h3 style={{ margin: "4px 0", fontSize: "16px" }}>{lang === "en" ? item.titleEn : item.titleEs}</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "#94A3B8" }}>{lang === "en" ? item.descEn : item.descEs}</p>
                  </div>
                  <a href={item.url} target="_blank" rel="noreferrer" style={{ padding: "10px 16px", borderRadius: "10px", backgroundColor: item.accent, color: "#020617", fontWeight: 800, fontSize: "13px", textDecoration: "none" }}>{lang === "en" ? item.ctaEn : item.ctaEs}</a>
                </div>
                {index === 1 && <NativeAdSlot />}
                {index === 3 && <Banner300x250Slot />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </main>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, backgroundColor: "#0F131C", borderTop: "1px solid #1E293B", padding: "10px 16px", zIndex: 40, display: "flex", justifyContent: "center", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "12px", color: "#CBD5E1" }}>🔥 Up to 45% OFF Tech & Crypto Hardware on Amazon</span>
        <a href={AMAZON_DAILY_DEALS_LINK} target="_blank" rel="noreferrer" style={{ padding: "6px 14px", borderRadius: "8px", backgroundColor: "#FBBF24", color: "#020617", fontWeight: 800, fontSize: "12px", textDecoration: "none" }}>Claim Deal ↗</a>
      </div>
    </div>
  );
}
