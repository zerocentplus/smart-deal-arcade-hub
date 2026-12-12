import React, { useState, useEffect } from "react";

type TabType = "arcade" | "higherlower" | "auctions" | "calculators";
type LangType = "en" | "es";

interface AuctionLot {
  id: string;
  category: "Antique" | "Real Estate" | "Electronics";
  titleEn: string;
  titleEs: string;
  currentBid: number;
  estMarketValue: number;
  timeLeft: string;
  platform: string;
  affiliateUrl: string;
}

interface PriceItem {
  nameEn: string;
  nameEs: string;
  category: string;
  price: number;
}

const PRICE_ITEMS: PriceItem[] = [
  { nameEn: "1 oz Fine Gold Bar (24K)", nameEs: "Lingote de Oro Fino 1 oz (24K)", category: "Commodities", price: 2740 },
  { nameEn: "1965 Vintage Swiss Chronograph Watch", nameEs: "Reloj Cronógrafo Suizo Vintage 1965", category: "Antique", price: 3450 },
  { nameEn: "Apple Vision Pro (512GB)", nameEs: "Apple Vision Pro (512GB)", category: "Tech", price: 3699 },
  { nameEn: "19th Century Antique Silver Tea Set", nameEs: "Juego de Té de Plata Antigua Siglo XIX", category: "Antique", price: 1850 },
  { nameEn: "NVIDIA RTX 4090 GPU", nameEs: "Tarjeta Gráfica NVIDIA RTX 4090", category: "Hardware", price: 1950 },
  { nameEn: "Rare First-Edition Signed Economics Book", nameEs: "Libro de Economía Primera Edición Firmado", category: "Collectibles", price: 920 },
  { nameEn: "100 Shares of S&P 500 ETF (SPY)", nameEs: "100 Acciones del ETF S&P 500 (SPY)", category: "Stocks", price: 59800 },
  { nameEn: "Studio Apartment in Tbilisi (Auction Lot)", nameEs: "Apartamento Estudio en Tiflis (Subasta)", category: "Real Estate", price: 42500 },
  { nameEn: "Rolex Submariner Date (Pre-Owned)", nameEs: "Rolex Submariner Date (Segunda Mano)", category: "Luxury", price: 11800 },
  { nameEn: "1 Kilogram Physical Silver Bar", nameEs: "Lingote de Plata Física de 1 Kilogramo", category: "Commodities", price: 1040 },
];

const SAMPLE_LOTS: AuctionLot[] = [
  {
    id: "LOT-101",
    category: "Antique",
    titleEn: "1920s Mechanical Chronometer Pocket Watch (Verified Movement)",
    titleEs: "Reloj de Bolsillo Cronómetro Mecánico 1920s (Verificado)",
    currentBid: 340,
    estMarketValue: 620,
    timeLeft: "02h 14m",
    platform: "Catawiki / eBay",
    affiliateUrl: "https://www.ebay" + ".com",
  },
  {
    id: "LOT-204",
    category: "Real Estate",
    titleEn: "Studio Apartment — High-Yield Tourist District (Auction Lot)",
    titleEs: "Apartamento Estudio — Zona Turística de Alta Rentabilidad",
    currentBid: 38500,
    estMarketValue: 49000,
    timeLeft: "1d 06h",
    platform: "Public Property Auction",
    affiliateUrl: "https://www.eauction" + ".ge",
  },
  {
    id: "LOT-309",
    category: "Electronics",
    titleEn: "Refurbished Enterprise GPU Workstation Node (2x RTX)",
    titleEs: "Estación de Trabajo GPU Reacondicionada (2x RTX)",
    currentBid: 1150,
    estMarketValue: 1850,
    timeLeft: "00h 48m",
    platform: "eBay Tech Auctions",
    affiliateUrl: "https://www.ebay" + ".com",
  },
  {
    id: "LOT-412",
    category: "Antique",
    titleEn: "Signed First-Edition Numismatic Atlas & Silver Coin Set",
    titleEs: "Atlas Numismático Primera Edición y Set de Monedas de Plata",
    currentBid: 210,
    estMarketValue: 430,
    timeLeft: "04h 35m",
    platform: "Catawiki Collectibles",
    affiliateUrl: "https://www.catawiki" + ".com",
  },
];

// თქვენი ოფიციალური რეფერალური ბმულები
const OKX_REF_LINK = "https://www.okx" + ".com/join/HGME4SXC";
const BYBIT_REF_LINK = "https://www.bybit" + ".com/invite?ref=VWDJQRD";
const BINANCE_REF_LINK =
  "https://www.binance" +
  ".com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_CVXF4&utm_source=referral_entrance";
const SOLANA_FOUNTAIN_LINK = "https://solana-reclaimer" + ".vercel.app/";

export default function SmartDealAndArcadeHub() {
  const [lang, setLang] = useState<LangType>("en");
  const [activeTab, setActiveTab] = useState<TabType>("arcade");
  const [copiedMsg, setCopiedMsg] = useState("");

  // --- GAME 1: 15s REFLEX ARCADE ---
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
    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [playing, timeLeft, score, highScore]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(15);
    setPlaying(true);
    moveTarget();
  };

  const moveTarget = () => {
    const top = Math.floor(Math.random() * 72) + 10;
    const left = Math.floor(Math.random() * 75) + 10;
    const isTrap = Math.random() < 0.22;
    setTargetPos({ top, left });
    setTargetType(isTrap ? "trap" : "gem");
  };

  const handleTargetClick = () => {
    if (!playing) return;
    if (targetType === "gem") {
      setScore((s) => s + 10);
    } else {
      setScore((s) => Math.max(0, s - 15));
    }
    moveTarget();
  };

  // --- GAME 2: HIGHER OR LOWER PRICE CHALLENGE ---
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

  // --- VIRAL SHARE FUNCTION ---
  const shareChallenge = (text: string) => {
    const siteUrl = typeof window !== "undefined" ? window.location.href : "";
    const fullText =
      lang === "en"
        ? `${text} Play free here: ${siteUrl}`
        : `${text} Juega gratis aquí: ${siteUrl}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullText);
      setCopiedMsg(
        lang === "en"
          ? "Challenge link copied! Paste it in any chat to challenge friends."
          : "¡Enlace copiado! Pégalo en cualquier chat para retar a tus amigos."
      );
      setTimeout(() => setCopiedMsg(""), 4000);
    }
  };

  // --- AUCTION FILTER STATE ---
  const [lotFilter, setLotFilter] = useState<string>("All");
  const filteredLots =
    lotFilter === "All"
      ? SAMPLE_LOTS
      : SAMPLE_LOTS.filter((l) => l.category === lotFilter);

  // --- FINANCIAL & REAL ESTATE CALCULATOR STATE ---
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
  ).toFixed(2);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0B0D12",
        color: "#F4F4F5",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "24px 16px",
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            borderBottom: "1px solid #1F2430",
            paddingBottom: "16px",
            marginBottom: "20px",
          }}
        >
          <div>
            <span
              style={{
                background: "#1E293B",
                color: "#38BDF8",
                padding: "4px 10px",
                borderRadius: "6px",
                fontSize: "11px",
                fontWeight: "bold",
                letterSpacing: "0.05em",
              }}
            >
              SMART DEAL, AUCTION & ARCADE HUB
            </span>
            <h1 style={{ fontSize: "24px", margin: "8px 0 4px 0", color: "#FFFFFF" }}>
              {lang === "en"
                ? "Market Reflex Arcade & Deal Aggregator"
                : "Arcade de Reflejos y Radar de Subastas"}
            </h1>
            <p style={{ fontSize: "13px", color: "#94A3B8", margin: 0 }}>
              {lang === "en"
                ? "Play Free Mini-Games • Track Undervalued Auctions • Calculate Real Estate & Stock ROI"
                : "Juega Mini-Juegos Gratis • Encuentra Subastas Baratas • Calcula Rentabilidad ROI"}
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              style={{
                background: "#1E293B",
                border: "1px solid #38BDF8",
                color: "#38BDF8",
                padding: "8px 12px",
                borderRadius: "10px",
                fontSize: "12px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🌐 {lang === "en" ? "EN / ES" : "ES / EN"}
            </button>
            <div
              style={{
                background: "#111622",
                border: "1px solid #1E293B",
                padding: "8px 12px",
                borderRadius: "10px",
                fontSize: "12px",
                color: "#38BDF8",
                fontWeight: "bold",
              }}
            >
              {lang === "en" ? "REFLEX BEST" : "RÉCORD"}: {highScore} PTS
            </div>
            <div
              style={{
                background: "#111622",
                border: "1px solid #1E293B",
                padding: "8px 12px",
                borderRadius: "10px",
                fontSize: "12px",
                color: "#22C55E",
                fontWeight: "bold",
              }}
            >
              {lang === "en" ? "PRICE STREAK" : "RACHA"}: {bestStreak}x
            </div>
          </div>
        </div>

        {/* LIVE MONETIZATION PARTNER BANNER (OKX + Bybit + Binance + Solana Fountain) */}
        <div
          style={{
            background: "linear-gradient(90deg, #0F172A 0%, #172554 100%)",
            border: "1px solid #2563EB",
            borderRadius: "12px",
            padding: "14px 18px",
            marginBottom: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ maxWidth: "460px" }}>
            <div style={{ fontSize: "11px", color: "#60A5FA", fontWeight: "bold", marginBottom: "2px" }}>
              {lang === "en"
                ? "VERIFIED REWARDS & WALLET TOOLS"
                : "BONOS VERIFICADOS Y HERRAMIENTAS DE BILLETERA"}
            </div>
            <div style={{ fontSize: "13px", color: "#F8FAFC" }}>
              {lang === "en"
                ? "Claim welcome bonuses & fee rebates on top exchanges or check forgotten SOL in old wallets."
                : "Reclama bonos de bienvenida y reembolsos en los mejores exchanges o recupera SOL olvidado."}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <a
              href={OKX_REF_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#22C55E",
                color: "#052E16",
                fontWeight: "bold",
                padding: "9px 13px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              {lang === "en" ? "OKX Bonus ↗" : "Bono OKX ↗"}
            </a>
            <a
              href={BYBIT_REF_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#F59E0B",
                color: "#1C1917",
                fontWeight: "bold",
                padding: "9px 13px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              {lang === "en" ? "Bybit Bonus ↗" : "Bono Bybit ↗"}
            </a>
            <a
              href={BINANCE_REF_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#EAB308",
                color: "#1C1917",
                fontWeight: "bold",
                padding: "9px 13px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              {lang === "en" ? "Binance Box ↗" : "Caja Binance ↗"}
            </a>
            <a
              href={SOLANA_FOUNTAIN_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#38BDF8",
                color: "#09090B",
                fontWeight: "bold",
                padding: "9px 13px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "12px",
              }}
            >
              {lang === "en" ? "Find Free SOL ↗" : "SOL Gratis ↗"}
            </a>
          </div>
        </div>

        {/* Share Toast Notification */}
        {copiedMsg && (
          <div
            style={{
              background: "#052E16",
              border: "1px solid #22C55E",
              color: "#86EFAC",
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "12px",
              marginBottom: "16px",
              fontWeight: "bold",
            }}
          >
            ✅ {copiedMsg}
          </div>
        )}

        {/* Navigation Tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
          {[
            { id: "arcade", label: lang === "en" ? "🎮 15s Reflex Game" : "🎮 Juego Reflejos 15s" },
            { id: "higherlower", label: lang === "en" ? "🔮 Higher or Lower (Game 2)" : "🔮 Mayor o Menor (Juego 2)" },
            { id: "auctions", label: lang === "en" ? "🔨 Auction & Antique Radar" : "🔨 Radar de Subastas" },
            { id: "calculators", label: lang === "en" ? "📊 Property & Stock ROI Tools" : "📊 Calculadoras ROI" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              style={{
                padding: "10px 16px",
                borderRadius: "10px",
                border: activeTab === tab.id ? "1px solid #38BDF8" : "1px solid #1E293B",
                background: activeTab === tab.id ? "#0F172A" : "#111622",
                color: activeTab === tab.id ? "#38BDF8" : "#94A3B8",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: 15-SECOND ARCADE MINI-GAME */}
        {activeTab === "arcade" && (
          <div
            style={{
              background: "#111622",
              border: "1px solid #1E293B",
              borderRadius: "14px",
              padding: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <div>
                <h2 style={{ fontSize: "18px", margin: "0 0 4px 0" }}>
                  {lang === "en"
                    ? "Catch the Green Alpha (+10) • Avoid Red Traps (-15)"
                    : "Atrapa los Verdes (+10) • Evita las Trampas Rojas (-15)"}
                </h2>
                <p style={{ fontSize: "12px", color: "#94A3B8", margin: 0 }}>
                  {lang === "en"
                    ? "Fast-paced reflex challenge. Tap as many green targets as possible in 15 seconds!"
                    : "Desafío rápido de reflejos. ¡Toca tantos objetivos verdes como puedas en 15 segundos!"}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "20px", fontWeight: "bold", color: "#38BDF8" }}>
                  {score} PTS
                </div>
                <div style={{ fontSize: "12px", color: timeLeft <= 5 ? "#F87171" : "#94A3B8" }}>
                  {lang === "en" ? "Time" : "Tiempo"}: {timeLeft}s
                </div>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                height: "320px",
                background: "#090B10",
                border: "1px solid #1E293B",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {!playing ? (
                <div style={{ textAlign: "center", padding: "20px" }}>
                  <div style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "8px" }}>
                    {timeLeft === 0
                      ? lang === "en"
                        ? `Round Over! Score: ${score} PTS`
                        : `¡Ronda Terminada! Puntos: ${score} PTS`
                      : lang === "en"
                      ? "Ready to Test Your Speed?"
                      : "¿Listo para Probar tu Velocidad?"}
                  </div>
                  <p style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "16px" }}>
                    {lang === "en"
                      ? `Beat your high score (${highScore} PTS) or challenge a friend!`
                      : `¡Supera tu récord (${highScore} PTS) o reta a un amigo!`}
                  </p>
                  <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                    <button
                      onClick={startGame}
                      style={{
                        background: "#38BDF8",
                        color: "#09090B",
                        fontWeight: "bold",
                        padding: "12px 24px",
                        borderRadius: "10px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      {timeLeft === 0
                        ? lang === "en"
                          ? "Play Again ↻"
                          : "Jugar de Nuevo ↻"
                        : lang === "en"
                        ? "Start 15s Round ▶"
                        : "Iniciar Ronda 15s ▶"}
                    </button>
                    {timeLeft === 0 && (
                      <>
                        <button
                          onClick={() =>
                            shareChallenge(
                              lang === "en"
                                ? `⚡ I scored ${score} PTS in 15 seconds on Market Reflex Arcade! Can you beat me?`
                                : `⚡ ¡Hice ${score} PTS en 15 segundos en Market Reflex Arcade! ¿Puedes superarme?`
                            )
                          }
                          style={{
                            background: "#1E293B",
                            color: "#F8FAFC",
                            fontWeight: "bold",
                            padding: "12px 18px",
                            borderRadius: "10px",
                            border: "1px solid #38BDF8",
                            cursor: "pointer",
                            fontSize: "13px",
                          }}
                        >
                          {lang === "en" ? "Challenge a Friend 📋" : "Retar a un Amigo 📋"}
                        </button>
                        <a
                          href={SOLANA_FOUNTAIN_LINK}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            background: "#22C55E",
                            color: "#052E16",
                            fontWeight: "bold",
                            padding: "12px 18px",
                            borderRadius: "10px",
                            textDecoration: "none",
                            fontSize: "13px",
                          }}
                        >
                          {lang === "en" ? "Check Unclaimed SOL ↗" : "Revisar SOL Gratis ↗"}
                        </a>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleTargetClick}
                  style={{
                    position: "absolute",
                    top: `${targetPos.top}%`,
                    left: `${targetPos.left}%`,
                    width: "58px",
                    height: "58px",
                    borderRadius: "50%",
                    border: "2px solid #FFFFFF",
                    background: targetType === "gem" ? "#22C55E" : "#EF4444",
                    color: "#FFFFFF",
                    fontWeight: "bold",
                    fontSize: "13px",
                    cursor: "pointer",
                    boxShadow: "0 0 18px rgba(56, 189, 248, 0.35)",
                  }}
                >
                  {targetType === "gem" ? "+10" : "-15"}
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: HIGHER OR LOWER PRICE CHALLENGE */}
        {activeTab === "higherlower" && (
          <div
            style={{
              background: "#111622",
              border: "1px solid #1E293B",
              borderRadius: "14px",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "18px",
              }}
            >
              <div>
                <h2 style={{ fontSize: "18px", margin: "0 0 4px 0" }}>
                  {lang === "en"
                    ? "Higher or Lower — Real Assets, Antiques & Property"
                    : "Mayor o Menor — Activos Reales, Antigüedades y Propiedades"}
                </h2>
                <p style={{ fontSize: "12px", color: "#94A3B8", margin: 0 }}>
                  {lang === "en"
                    ? "Guess whether the next item costs MORE or LESS than the current item!"
                    : "¡Adivina si el siguiente artículo cuesta MÁS o MENOS que el actual!"}
                </p>
              </div>
              <div style={{ fontSize: "18px", fontWeight: "bold", color: "#22C55E" }}>
                {lang === "en" ? "Streak" : "Racha"}: {streak}x
              </div>
            </div>

            {!hlGameOver ? (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    background: "#090B10",
                    border: "1px solid #1E293B",
                    borderRadius: "12px",
                    padding: "20px",
                    textAlign: "center",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#38BDF8", fontWeight: "bold" }}>
                    {PRICE_ITEMS[currentIdx].category}
                  </span>
                  <div style={{ fontSize: "17px", fontWeight: "bold", margin: "8px 0" }}>
                    {lang === "en" ? PRICE_ITEMS[currentIdx].nameEn : PRICE_ITEMS[currentIdx].nameEs}
                  </div>
                  <div style={{ fontSize: "26px", fontWeight: "bold", color: "#22C55E" }}>
                    ${PRICE_ITEMS[currentIdx].price.toLocaleString()}
                  </div>
                </div>

                <div
                  style={{
                    background: "#090B10",
                    border: "1px solid #38BDF8",
                    borderRadius: "12px",
                    padding: "20px",
                    textAlign: "center",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#F59E0B", fontWeight: "bold" }}>
                    {PRICE_ITEMS[nextIdx].category}
                  </span>
                  <div style={{ fontSize: "17px", fontWeight: "bold", margin: "8px 0 14px 0" }}>
                    {lang === "en" ? PRICE_ITEMS[nextIdx].nameEn : PRICE_ITEMS[nextIdx].nameEs}
                  </div>
                  <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                    <button
                      onClick={() => handleHigherLowerGuess("higher")}
                      style={{
                        background: "#22C55E",
                        color: "#052E16",
                        fontWeight: "bold",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      ▲ {lang === "en" ? "HIGHER" : "MAYOR"}
                    </button>
                    <button
                      onClick={() => handleHigherLowerGuess("lower")}
                      style={{
                        background: "#EF4444",
                        color: "#FFFFFF",
                        fontWeight: "bold",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      ▼ {lang === "en" ? "LOWER" : "MENOR"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                style={{
                  background: "#090B10",
                  border: "1px solid #EF4444",
                  borderRadius: "12px",
                  padding: "24px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "20px", fontWeight: "bold", color: "#F87171", marginBottom: "6px" }}>
                  {lang === "en"
                    ? `Wrong Guess! ${PRICE_ITEMS[nextIdx].nameEn} is $${PRICE_ITEMS[nextIdx].price.toLocaleString()}`
                    : `¡Fallaste! ${PRICE_ITEMS[nextIdx].nameEs} cuesta $${PRICE_ITEMS[nextIdx].price.toLocaleString()}`}
                </div>
                <p style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "16px" }}>
                  {lang === "en" ? "Final Streak" : "Racha Final"}: <strong>{streak}x</strong>
                </p>
                <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                  <button
                    onClick={restartHigherLower}
                    style={{
                      background: "#38BDF8",
                      color: "#09090B",
                      fontWeight: "bold",
                      padding: "10px 22px",
                      borderRadius: "8px",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    {lang === "en" ? "Play Again ↻" : "Jugar de Nuevo ↻"}
                  </button>
                  <button
                    onClick={() =>
                      shareChallenge(
                        lang === "en"
                          ? `🔮 I got a ${streak}x streak guessing real asset & antique prices! Beat my score:`
                          : `🔮 ¡Logré una racha de ${streak}x adivinando precios de antigüedades y activos! Supérame:`
                      )
                    }
                    style={{
                      background: "#1E293B",
                      color: "#F8FAFC",
                      fontWeight: "bold",
                      padding: "10px 18px",
                      borderRadius: "8px",
                      border: "1px solid #38BDF8",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    {lang === "en" ? "Challenge a Friend 📋" : "Retar a un Amigo 📋"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: AUCTION & ANTIQUE DEAL RADAR */}
        {activeTab === "auctions" && (
          <div
            style={{
              background: "#111622",
              border: "1px solid #1E293B",
              borderRadius: "14px",
              padding: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "16px",
              }}
            >
              <h2 style={{ fontSize: "18px", margin: 0 }}>
                {lang === "en"
                  ? "Curated Undervalued Auction Lots (Antiques, Property & Tech)"
                  : "Lotes de Subasta Infravalorados (Antigüedades, Propiedades y Tecnología)"}
              </h2>
              <div style={{ display: "flex", gap: "6px" }}>
                {["All", "Antique", "Real Estate", "Electronics"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setLotFilter(cat)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "8px",
                      border: "1px solid #1E293B",
                      background: lotFilter === cat ? "#38BDF8" : "#090B10",
                      color: lotFilter === cat ? "#09090B" : "#94A3B8",
                      fontSize: "12px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {filteredLots.map((lot) => {
                const spread = lot.estMarketValue - lot.currentBid;
                const discountPct = Math.round((spread / lot.estMarketValue) * 100);
                return (
                  <div
                    key={lot.id}
                    style={{
                      background: "#090B10",
                      border: "1px solid #1E293B",
                      borderRadius: "10px",
                      padding: "16px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: "11px",
                          color: "#38BDF8",
                          fontWeight: "bold",
                          textTransform: "uppercase",
                        }}
                      >
                        {lot.category} • {lot.platform} • {lot.timeLeft}
                      </span>
                      <div style={{ fontSize: "15px", fontWeight: "bold", margin: "4px 0" }}>
                        {lang === "en" ? lot.titleEn : lot.titleEs}
                      </div>
                      <div style={{ fontSize: "12px", color: "#94A3B8" }}>
                        {lang === "en" ? "Current Bid" : "Puja Actual"}:{" "}
                        <strong style={{ color: "#FFFFFF" }}>${lot.currentBid.toLocaleString()}</strong> •{" "}
                        {lang === "en" ? "Est. Value" : "Valor Est."}:{" "}
                        <strong>${lot.estMarketValue.toLocaleString()}</strong>{" "}
                        <span style={{ color: "#22C55E", fontWeight: "bold" }}>
                          ({discountPct}% {lang === "en" ? "Below Est. Value" : "Bajo Valor Est."})
                        </span>
                      </div>
                    </div>
                    <a
                      href={lot.affiliateUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        background: "#38BDF8",
                        color: "#09090B",
                        fontWeight: "bold",
                        padding: "10px 16px",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontSize: "12px",
                      }}
                    >
                      {lang === "en" ? "Inspect Lot ↗" : "Ver Lote ↗"}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: PROPERTY & STOCK DIVIDEND CALCULATORS */}
        {activeTab === "calculators" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "16px",
            }}
          >
            <div
              style={{
                background: "#111622",
                border: "1px solid #1E293B",
                borderRadius: "14px",
                padding: "20px",
              }}
            >
              <h3 style={{ fontSize: "16px", margin: "0 0 12px 0", color: "#38BDF8" }}>
                {lang === "en"
                  ? "🏢 Real Estate Rental Yield & Payback"
                  : "🏢 Rentabilidad y Retorno Inmobiliario"}
              </h3>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                {lang === "en" ? "Property Purchase Price ($)" : "Precio de Compra ($)"}
              </label>
              <input
                type="number"
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #1E293B",
                  background: "#090B10",
                  color: "#FFFFFF",
                  marginBottom: "10px",
                }}
              />
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                {lang === "en" ? "Expected Monthly Rent ($)" : "Alquiler Mensual Esperado ($)"}
              </label>
              <input
                type="number"
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #1E293B",
                  background: "#090B10",
                  color: "#FFFFFF",
                  marginBottom: "10px",
                }}
              />
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                {lang === "en" ? "Annual Maintenance / Tax ($)" : "Gastos e Impuestos Anuales ($)"}
              </label>
              <input
                type="number"
                value={annualExpenses}
                onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #1E293B",
                  background: "#090B10",
                  color: "#FFFFFF",
                  marginBottom: "14px",
                }}
              />
              <div style={{ background: "#090B10", padding: "12px", borderRadius: "10px", border: "1px solid #1E293B" }}>
                <div style={{ fontSize: "12px", color: "#94A3B8" }}>
                  {lang === "en" ? "Net Annual Yield" : "Rentabilidad Neta Anual"}:{" "}
                  <strong style={{ color: "#22C55E", fontSize: "16px" }}>{annualYieldPercent}%</strong>
                </div>
                <div style={{ fontSize: "12px", color: "#94A3B8", marginTop: "4px" }}>
                  {lang === "en" ? "Full Payback Period" : "Período de Recuperación"}:{" "}
                  <strong style={{ color: "#FFFFFF" }}>
                    {paybackYears} {lang === "en" ? "Years" : "Años"}
                  </strong>
                </div>
              </div>
            </div>

            <div
              style={{
                background: "#111622",
                border: "1px solid #1E293B",
                borderRadius: "14px",
                padding: "20px",
              }}
            >
              <h3 style={{ fontSize: "16px", margin: "0 0 12px 0", color: "#38BDF8" }}>
                {lang === "en"
                  ? "📈 Stock Dividend & Compound Estimator"
                  : "📈 Calculadora de Dividendos e Interés Compuesto"}
              </h3>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                {lang === "en" ? "Initial Portfolio ($)" : "Inversión Inicial ($)"}
              </label>
              <input
                type="number"
                value={stockInvest}
                onChange={(e) => setStockInvest(Number(e.target.value))}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #1E293B",
                  background: "#090B10",
                  color: "#FFFFFF",
                  marginBottom: "10px",
                }}
              />
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                {lang === "en" ? "Annual Yield / Return (%)" : "Rendimiento Anual (%)"}
              </label>
              <input
                type="number"
                step="0.1"
                value={dividendYield}
                onChange={(e) => setDividendYield(Number(e.target.value))}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #1E293B",
                  background: "#090B10",
                  color: "#FFFFFF",
                  marginBottom: "10px",
                }}
              />
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                {lang === "en" ? "Holding Duration (Years)" : "Duración (Años)"}
              </label>
              <input
                type="number"
                value={yearsHold}
                onChange={(e) => setYearsHold(Number(e.target.value))}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #1E293B",
                  background: "#090B10",
                  color: "#FFFFFF",
                  marginBottom: "14px",
                }}
              />
              <div style={{ background: "#090B10", padding: "12px", borderRadius: "10px", border: "1px solid #1E293B" }}>
                <div style={{ fontSize: "12px", color: "#94A3B8" }}>
                  {lang === "en" ? `Projected Value (${yearsHold}y)` : `Valor Proyectado (${yearsHold} años)`}:{" "}
                  <strong style={{ color: "#22C55E", fontSize: "16px" }}>${Number(projectedValue).toLocaleString()}</strong>
                </div>
                <div style={{ fontSize: "12px", color: "#94A3B8", marginTop: "4px" }}>
                  {lang === "en" ? "Net Compound Gain" : "Ganancia Neta"}:{" "}
                  <strong style={{ color: "#FFFFFF" }}>
                    +${(Number(projectedValue) - stockInvest).toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
