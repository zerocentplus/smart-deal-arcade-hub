import React, { useState, useEffect } from "react";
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
} from "./data";

type TabType = "arcade" | "higherlower" | "auctions" | "calculators";
type LangType = "en" | "es";

export default function SmartDealAndArcadeHub() {
  const [lang, setLang] = useState<LangType>("en");
  const [activeTab, setActiveTab] = useState<TabType>("arcade");
  const [copiedMsg, setCopiedMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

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

  const moveTarget = () => {
    const top = Math.floor(Math.random() * 68) + 14;
    const left = Math.floor(Math.random() * 70) + 14;
    setTargetPos({ top, left });
    setTargetType(Math.random() < 0.22 ? "trap" : "gem");
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(15);
    setPlaying(true);
    moveTarget();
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
    while (candidate === excludeIdx) {
      candidate = Math.floor(Math.random() * PRICE_ITEMS.length);
    }
    return candidate;
  };

  const handleHigherLowerGuess = (guess: "higher" | "lower") => {
    const currPrice = PRICE_ITEMS[currentIdx].price;
    const nxtPrice = PRICE_ITEMS[nextIdx].price;
    const isCorrect =
      (guess === "higher" && nxtPrice >= currPrice) ||
      (guess === "lower" && nxtPrice <= currPrice);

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

  const siteUrl = "https://smart-deal-arcade-hub" + ".vercel.app";

  const copyShareText = () => {
    const caption =
      lang === "en"
        ? `15s Market Reflex Challenge + Today's Top Tech & Crypto Deals! Play free: ${siteUrl}`
        : `Desafío de Reflejos 15s + Mejores Ofertas! Juega gratis: ${siteUrl}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(caption);
      setCopiedMsg(
        lang === "en"
          ? "Share text & link copied to clipboard!"
          : "¡Texto y enlace copiados al portapapeles!"
      );
      setTimeout(() => setCopiedMsg(""), 3500);
    }
  };

  const shareOnX = () => {
    const text = encodeURIComponent(
      `15s Market Reflex Challenge + Curated Tech & Crypto Deals: ${siteUrl}`
    );
    window.open(`https://x.com{text}`, "_blank", "noopener,noreferrer");
  };

  const handleAmazonSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim() || "today deals";
    window.open(
      "https://www.amazon" + ".com/s?k=" + encodeURIComponent(q) + "&tag=" + AMAZON_TAG,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const [lotFilter, setLotFilter] = useState<string>("All");
  const filteredLots =
    lotFilter === "All"
      ? GLOBAL_DEALS
      : GLOBAL_DEALS.filter((l) => l.category === lotFilter);

  const [propertyPrice, setPropertyPrice] = useState(55000);
  const [monthlyRent, setMonthlyRent] = useState(550);
  const [annualExpenses, setAnnualExpenses] = useState(600);
  const netAnnualIncome = monthlyRent * 12 - annualExpenses;
  const annualYieldPercent =
    propertyPrice > 0 ? ((netAnnualIncome / propertyPrice) * 100).toFixed(2) : "0";
  const paybackYears =
    netAnnualIncome > 0 ? (propertyPrice / netAnnualIncome).toFixed(1) : "∞";

  const [stockInvest, setStockInvest] = useState(5000);
  const [dividendYield, setDividendYield] = useState(6.5);
  const [yearsHold, setYearsHold] = useState(5);
  const projectedValue = (
    stockInvest * Math.pow(1 + dividendYield / 100, yearsHold)
  ).toFixed(0);
  const totalProfit = (Number(projectedValue) - stockInvest).toFixed(0);

  const cardStyle: React.CSSProperties = {
    backgroundColor: "#121722",
    border: "1px solid #1E293B",
    borderRadius: "16px",
    padding: "20px",
  };

  const tabBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: "10px 16px",
    borderRadius: "10px",
    border: active ? "1px solid #34D399" : "1px solid #1E293B",
    backgroundColor: active ? "#10B981" : "#121722",
    color: active ? "#06110D" : "#CBD5E1",
    fontWeight: 700,
    fontSize: "13px",
    cursor: "pointer",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0B0E14",
        color: "#F1F5F9",
        fontFamily: "system-ui, -apple-system, sans-serif",
        paddingBottom: "64px",
      }}
    >
      <header
        style={{
          backgroundColor: "#0F131C",
          borderBottom: "1px solid #1E293B",
          position: "sticky",
          top: 0,
          zIndex: 30,
        }}
      >
        <div
          style={{
            maxWidth: "1120px",
            margin: "0 auto",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                backgroundColor: "#10B981",
                color: "#05140E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "18px",
              }}
            >
              $
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "16px" }}>
                Market Reflex Arcade & Deal Hub
              </div>
              <div style={{ fontSize: "12px", color: "#94A3B8" }}>
                {lang === "en"
                  ? "Interactive Market Games • Curated Tech & Crypto Deals"
                  : "Juegos Interactivos • Ofertas Seleccionadas"}
              </div>
            </div>
          </div>

          <button
            onClick={() => setLang(lang === "en" ? "es" : "en")}
            style={{
              backgroundColor: "#1E293B",
              color: "#F1F5F9",
              border: "1px solid #334155",
              borderRadius: "8px",
              padding: "6px 12px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {lang === "en" ? "ES" : "EN"}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: "1120px", margin: "0 auto", padding: "24px 20px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "24px",
          }}
        >
          <button
            style={tabBtnStyle(activeTab === "arcade")}
            onClick={() => setActiveTab("arcade")}
          >
            {lang === "en" ? "15s Reflex Game" : "Juego de Reflejos 15s"}
          </button>
          <button
            style={tabBtnStyle(activeTab === "higherlower")}
            onClick={() => setActiveTab("higherlower")}
          >
            {lang === "en" ? "Higher or Lower" : "Mayor o Menor"}
          </button>
          <button
            style={tabBtnStyle(activeTab === "auctions")}
            onClick={() => setActiveTab("auctions")}
          >
            {lang === "en" ? "Global Deals" : "Ofertas Globales"}
          </button>
          <button
            style={tabBtnStyle(activeTab === "calculators")}
            onClick={() => setActiveTab("calculators")}
          >
            {lang === "en" ? "ROI Calculators" : "Calculadoras ROI"}
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px",
            marginBottom: "32px",
          }}
        >
          {activeTab === "arcade" && (
            <div style={cardStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "14px",
                }}
              >
                <div>
                  <h2 style={{ margin: 0, fontSize: "17px" }}>
                    {lang === "en"
                      ? "15-Second Market Reflex Challenge"
                      : "Desafío de Reflejos de 15 Segundos"}
                  </h2>
                  <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94A3B8" }}>
                    {lang === "en"
                      ? "Tap green gems (+10) and avoid red traps (-15)."
                      : "Toca gemas verdes (+10) y evita trampas rojas (-15)."}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "14px", textAlign: "center" }}>
                  <div>
                    <div style={{ fontSize: "10px", color: "#94A3B8" }}>TIME</div>
                    <div style={{ fontWeight: 800, color: "#FBBF24" }}>{timeLeft}s</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", color: "#94A3B8" }}>SCORE</div>
                    <div style={{ fontWeight: 800, color: "#34D399" }}>{score}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", color: "#94A3B8" }}>BEST</div>
                    <div style={{ fontWeight: 800, color: "#38BDF8" }}>{highScore}</div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  height: "220px",
                  backgroundColor: "#0B0E14",
                  border: "1px solid #1E293B",
                  borderRadius: "12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                {!playing ? (
                  <div style={{ textAlign: "center", padding: "16px" }}>
                    <p style={{ fontSize: "13px", color: "#CBD5E1", marginBottom: "14px" }}>
                      {lang === "en"
                        ? "Test your reaction speed in 15 seconds. Free to play."
                        : "Pon a prueba tu velocidad de reacción en 15 segundos."}
                    </p>
                    <button
                      onClick={startGame}
                      style={{
                        backgroundColor: "#10B981",
                        color: "#05140E",
                        border: "none",
                        borderRadius: "10px",
                        padding: "10px 20px",
                        fontWeight: 800,
                        fontSize: "13px",
                        cursor: "pointer",
                      }}
                    >
                      {lang === "en" ? "Start 15s Round" : "Iniciar Ronda 15s"}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleTargetClick}
                    style={{
                      position: "absolute",
                      top: `${targetPos.top}%`,
                      left: `${targetPos.left}%`,
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      border: "none",
                      backgroundColor: targetType === "gem" ? "#10B981" : "#EF4444",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      cursor: "pointer",
                      boxShadow: "0 0 16px rgba(16,185,129,0.4)",
                    }}
                  >
                    {targetType === "gem" ? "+10" : "-15"}
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === "higherlower" && (
            <div style={cardStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "14px",
                }}
              >
                <h2 style={{ margin: 0, fontSize: "17px" }}>
                  {lang === "en" ? "Price Higher or Lower" : "Precio Mayor o Menor"}
                </h2>
                <div style={{ fontSize: "13px", color: "#34D399", fontWeight: 700 }}>
                  Streak: {streak} | Best: {bestStreak}
                </div>
              </div>

              {!hlGameOver ? (
                <div style={{ display: "grid", gap: "12px" }}>
                  <div
                    style={{
                      backgroundColor: "#0B0E14",
                      padding: "14px",
                      borderRadius: "10px",
                      border: "1px solid #1E293B",
                    }}
                  >
                    <div style={{ fontSize: "11px", color: "#94A3B8" }}>
                      {PRICE_ITEMS[currentIdx]?.category}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "15px" }}>
                      {lang === "en"
                        ? PRICE_ITEMS[currentIdx]?.nameEn
                        : PRICE_ITEMS[currentIdx]?.nameEs}
                    </div>
                    <div style={{ color: "#FBBF24", fontWeight: 800, fontSize: "18px" }}>
                      ${PRICE_ITEMS[currentIdx]?.price.toLocaleString()}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "#0B0E14",
                      padding: "14px",
                      borderRadius: "10px",
                      border: "1px solid #1E293B",
                    }}
                  >
                    <div style={{ fontSize: "11px", color: "#94A3B8" }}>
                      {PRICE_ITEMS[nextIdx]?.category}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "10px" }}>
                      {lang === "en"
                        ? PRICE_ITEMS[nextIdx]?.nameEn
                        : PRICE_ITEMS[nextIdx]?.nameEs}
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        onClick={() => handleHigherLowerGuess("higher")}
                        style={{
                          flex: 1,
                          padding: "10px",
                          borderRadius: "8px",
                          border: "none",
                          backgroundColor: "#10B981",
                          color: "#05140E",
                          fontWeight: 800,
                          cursor: "pointer",
                        }}
                      >
                        Higher ▲
                      </button>
                      <button
                        onClick={() => handleHigherLowerGuess("lower")}
                        style={{
                          flex: 1,
                          padding: "10px",
                          borderRadius: "8px",
                          border: "none",
                          backgroundColor: "#F59E0B",
                          color: "#05140E",
                          fontWeight: 800,
                          cursor: "pointer",
                        }}
                      >
                        Lower ▼
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "24px 0" }}>
                  <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>
                    {lang === "en"
                      ? `Round Over! Final Streak: ${streak}`
                      : `¡Ronda Terminada! Racha Final: ${streak}`}
                  </div>
                  <button
                    onClick={restartHigherLower}
                    style={{
                      backgroundColor: "#10B981",
                      color: "#05140E",
                      border: "none",
                      borderRadius: "8px",
                      padding: "10px 18px",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    {lang === "en" ? "Play Again" : "Jugar de Nuevo"}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "auctions" && (
            <div style={cardStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <h2 style={{ margin: 0, fontSize: "17px" }}>
                  {lang === "en" ? "Global Curated Deals" : "Ofertas Globales"}
                </h2>
                <select
                  value={lotFilter}
                  onChange={(e) => setLotFilter(e.target.value)}
                  style={{
                    backgroundColor: "#0B0E14",
                    color: "#F1F5F9",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    padding: "6px 10px",
                    fontSize: "12px",
                  }}
                >
                  <option value="All">All Categories</option>
                  <option value="Amazon Deals">Amazon Deals</option>
                  <option value="Catawiki">Catawiki</option>
                  <option value="Real Estate">Real Estate</option>
                </select>
              </div>
              <div style={{ display: "grid", gap: "10px" }}>
                {filteredLots.map((lot) => (
                  <a
                    key={lot.id}
                    href={lot.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px",
                      backgroundColor: "#0B0E14",
                      border: "1px solid #1E293B",
                      borderRadius: "10px",
                      textDecoration: "none",
                      color: "#F1F5F9",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "13px" }}>
                        {lang === "en" ? lot.titleEn : lot.titleEs}
                      </div>
                      <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "2px" }}>
                        ${lot.currentPrice.toLocaleString()} (Est. $
                        {lot.estMarketValue.toLocaleString()}) • {lot.platform}
                      </div>
                    </div>
                    <span
                      style={{
                        color: "#FBBF24",
                        fontWeight: 700,
                        fontSize: "11px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {lot.badgeText} →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {activeTab === "calculators" && (
            <div style={cardStyle}>
              <h2 style={{ margin: "0 0 12px", fontSize: "17px" }}>
                {lang === "en"
                  ? "Property & Dividend ROI Estimator"
                  : "Calculadora ROI Inmobiliaria y Dividendos"}
              </h2>
              <div style={{ display: "grid", gap: "12px", fontSize: "13px" }}>
                <div
                  style={{
                    backgroundColor: "#0B0E14",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #1E293B",
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: "8px", color: "#34D399" }}>
                    Real Estate Rental Yield
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
                    <input
                      type="number"
                      value={propertyPrice}
                      onChange={(e) => setPropertyPrice(Number(e.target.value))}
                      placeholder="Price"
                      style={{
                        backgroundColor: "#121722",
                        border: "1px solid #334155",
                        color: "#fff",
                        padding: "6px",
                        borderRadius: "6px",
                      }}
                    />
                    <input
                      type="number"
                      value={monthlyRent}
                      onChange={(e) => setMonthlyRent(Number(e.target.value))}
                      placeholder="Rent/mo"
                      style={{
                        backgroundColor: "#121722",
                        border: "1px solid #334155",
                        color: "#fff",
                        padding: "6px",
                        borderRadius: "6px",
                      }}
                    />
                    <input
                      type="number"
                      value={annualExpenses}
                      onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                      placeholder="Exp/yr"
                      style={{
                        backgroundColor: "#121722",
                        border: "1px solid #334155",
                        color: "#fff",
                        padding: "6px",
                        borderRadius: "6px",
                      }}
                    />
                  </div>
                  <div style={{ marginTop: "8px", color: "#CBD5E1" }}>
                    Yield: <strong>{annualYieldPercent}%</strong> | Payback:{" "}
                    <strong>{paybackYears} yrs</strong>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#0B0E14",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #1E293B",
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: "8px", color: "#38BDF8" }}>
                    Compound Dividend Growth
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
                    <input
                      type="number"
                      value={stockInvest}
                      onChange={(e) => setStockInvest(Number(e.target.value))}
                      style={{
                        backgroundColor: "#121722",
                        border: "1px solid #334155",
                        color: "#fff",
                        padding: "6px",
                        borderRadius: "6px",
                      }}
                    />
                    <input
                      type="number"
                      step="0.5"
                      value={dividendYield}
                      onChange={(e) => setDividendYield(Number(e.target.value))}
                      style={{
                        backgroundColor: "#121722",
                        border: "1px solid #334155",
                        color: "#fff",
                        padding: "6px",
                        borderRadius: "6px",
                      }}
                    />
                    <input
                      type="number"
                      value={yearsHold}
                      onChange={(e) => setYearsHold(Number(e.target.value))}
                      style={{
                        backgroundColor: "#121722",
                        border: "1px solid #334155",
                        color: "#fff",
                        padding: "6px",
                        borderRadius: "6px",
                      }}
                    />
                  </div>
                  <div style={{ marginTop: "8px", color: "#CBD5E1" }}>
                    Projected: <strong>${projectedValue}</strong> (+${totalProfit})
                  </div>
                </div>
              </div>
            </div>
          )}

          <div style={cardStyle}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 800,
                color: "#FBBF24",
                letterSpacing: "0.05em",
                marginBottom: "4px",
              }}
            >
              SMART DEAL FINDER
            </div>
            <h2 style={{ margin: "0 0 12px", fontSize: "17px" }}>
              {lang === "en" ? "Search Any Amazon Discount" : "Buscar Descuentos en Amazon"}
            </h2>

            <form
              onSubmit={handleAmazonSearch}
              style={{ display: "flex", gap: "8px", marginBottom: "14px" }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ledger, YubiKey, NVMe SSD..."
                style={{
                  flex: 1,
                  backgroundColor: "#0B0E14",
                  border: "1px solid #334155",
                  borderRadius: "10px",
                  padding: "10px 12px",
                  color: "#F1F5F9",
                  fontSize: "13px",
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: "#FBBF24",
                  color: "#0B0E14",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px 16px",
                  fontWeight: 800,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                {lang === "en" ? "Find" : "Buscar"}
              </button>
            </form>

            <div style={{ display: "grid", gap: "8px" }}>
              <a
                href={AMAZON_DAILY_DEALS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  backgroundColor: "#0B0E14",
                  border: "1px solid #1E293B",
                  borderRadius: "10px",
                  textDecoration: "none",
                  color: "#FBBF24",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                <span>Amazon Today&apos;s Deals</span>
                <span>Up to 45% OFF →</span>
              </a>
              <a
                href={OKX_REF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  backgroundColor: "#0B0E14",
                  border: "1px solid #1E293B",
                  borderRadius: "10px",
                  textDecoration: "none",
                  color: "#34D399",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                <span>OKX Mystery Box</span>
                <span>Code: HGME4SXC →</span>
              </a>
              <a
                href={BYBIT_REF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  backgroundColor: "#0B0E14",
                  border: "1px solid #1E293B",
                  borderRadius: "10px",
                  textDecoration: "none",
                  color: "#F97316",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                <span>Bybit Welcome Rewards</span>
                <span>Ref: VWDJQRD →</span>
              </a>
              <a
                href={BINANCE_REF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  backgroundColor: "#0B0E14",
                  border: "1px solid #1E293B",
                  borderRadius: "10px",
                  textDecoration: "none",
                  color: "#FACC15",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                <span>Binance Refer2Earn Box</span>
                <span>Claim USDC →</span>
              </a>
              <a
                href={SOLANA_FOUNTAIN_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  backgroundColor: "#0B0E14",
                  border: "1px solid #1E293B",
                  borderRadius: "10px",
                  textDecoration: "none",
                  color: "#38BDF8",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                <span>Solana Rent Reclaimer</span>
                <span>Scan Free SOL →</span>
              </a>
            </div>
          </div>
        </div>

        <section style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              marginBottom: "16px",
            }}
          >
            <h2 style={{ margin: 0, fontSize: "18px" }}>
              {lang === "en"
                ? "Featured Guides & Verified Offers"
                : "Guías Destacadas y Ofertas Verificadas"}
            </h2>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={copyShareText}
                style={{
                  backgroundColor: "#1E293B",
                  color: "#F1F5F9",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {lang === "en" ? "Copy Share Link" : "Copiar Enlace"}
              </button>
              <button
                onClick={shareOnX}
                style={{
                  backgroundColor: "#0284C7",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Post on X
              </button>
            </div>
          </div>

          {copiedMsg && (
            <div
              style={{
                backgroundColor: "#064E3B",
                color: "#A7F3D0",
                padding: "10px 14px",
                borderRadius: "10px",
                fontSize: "13px",
                marginBottom: "16px",
              }}
            >
              {copiedMsg}
            </div>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "16px",
            }}
          >
            {BASE_FEED_ITEMS.map((item) => (
              <div
                key={item.id}
                style={{
                  ...cardStyle,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "14px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      color: item.accent,
                      textTransform: "uppercase",
                      marginBottom: "4px",
                    }}
                  >
                    {item.tag}
                  </div>
                  <h3 style={{ margin: "0 0 6px", fontSize: "16px" }}>
                    {lang === "en" ? item.titleEn : item.titleEs}
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "#94A3B8", lineHeight: 1.5 }}>
                    {lang === "en" ? item.descEn : item.descEs}
                  </p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    alignSelf: "flex-start",
                    backgroundColor: item.accent,
                    color: "#0B0E14",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    fontWeight: 800,
                    fontSize: "12px",
                    textDecoration: "none",
                  }}
                >
                  {lang === "en" ? item.ctaEn : item.ctaEs}
                </a>
              </div>
            ))}
          </div>
        </section>

        <footer
          style={{
            borderTop: "1px solid #1E293B",
            paddingTop: "16px",
            textAlign: "center",
            fontSize: "12px",
            color: "#64748B",
          }}
        >
          As an Amazon Associate I earn from qualifying purchases.
        </footer>
      </main>
    </div>
  );
}
