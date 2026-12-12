import React, { useState, useEffect } from "react";

type TabType = "arcade" | "auctions" | "calculators";

interface AuctionLot {
  id: string;
  category: "Antique" | "Real Estate" | "Electronics";
  title: string;
  currentBid: number;
  estMarketValue: number;
  timeLeft: string;
  platform: string;
  affiliateUrl: string;
}

const SAMPLE_LOTS: AuctionLot[] = [
  {
    id: "LOT-101",
    category: "Antique",
    title: "1920s Mechanical Chronometer Pocket Watch (Verified Movement)",
    currentBid: 340,
    estMarketValue: 620,
    timeLeft: "02h 14m",
    platform: "Catawiki / eBay",
    affiliateUrl: "https://ebay.com",
  },
  {
    id: "LOT-204",
    category: "Real Estate",
    title: "Studio Apartment — High-Yield Tourist District (Auction Lot)",
    currentBid: 38500,
    estMarketValue: 49000,
    timeLeft: "1d 06h",
    platform: "Public Property Auction",
    affiliateUrl: "https://eauction.ge",
  },
  {
    id: "LOT-309",
    category: "Electronics",
    title: "Refurbished Enterprise GPU Workstation Node (2x RTX)",
    currentBid: 1150,
    estMarketValue: 1850,
    timeLeft: "00h 48m",
    platform: "eBay Tech Auctions",
    affiliateUrl: "https://ebay.com",
  },
  {
    id: "LOT-412",
    category: "Antique",
    title: "Signed First-Edition Numismatic Atlas & Silver Coin Set",
    currentBid: 210,
    estMarketValue: 430,
    timeLeft: "04h 35m",
    platform: "Catawiki Collectibles",
    affiliateUrl: "https://catawiki.com",
  },
];

// თქვენი ოფიციალური რეფერალური ბმულები
const OKX_REF_LINK = "https://www.okx" + ".com/join/HGME4SXC";
const BYBIT_REF_LINK = "https://www.bybit" + ".com/invite?ref=VWDJQRD";
const BINANCE_REF_LINK = "https://www.binance" + ".com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_CVXF4&utm_source=referral_entrance";

const SOLANA_FOUNTAIN_LINK = "https://solana-reclaimer" + ".vercel.app/";

export default function SmartDealAndArcadeHub() {
  const [activeTab, setActiveTab] = useState<TabType>("arcade");

  // --- MINI-GAME STATE (Market Reflex Arcade) ---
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
              Market Reflex Arcade & Deal Aggregator
            </h1>
            <p style={{ fontSize: "13px", color: "#94A3B8", margin: 0 }}>
              Play Free 15s Reflex Challenges • Track Undervalued Auctions • Calculate Real Estate & Stock ROI
            </p>
          </div>
          <div
            style={{
              background: "#111622",
              border: "1px solid #1E293B",
              padding: "8px 14px",
              borderRadius: "10px",
              fontSize: "12px",
              color: "#38BDF8",
              fontWeight: "bold",
            }}
          >
            BEST ARCADE SCORE: {highScore} PTS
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
              VERIFIED REWARDS & WALLET TOOLS
            </div>
            <div style={{ fontSize: "13px", color: "#F8FAFC" }}>
              Claim welcome bonuses & fee rebates on top exchanges or check forgotten SOL in old wallets.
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
              OKX Bonus ↗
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
              Bybit Bonus ↗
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
              Binance Box ↗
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
              Find Free SOL ↗
            </a>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
          {[
            { id: "arcade", label: "🎮 15s Reflex Game (Play)" },
            { id: "auctions", label: "🔨 Auction & Antique Radar" },
            { id: "calculators", label: "📊 Property & Stock ROI Tools" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              style={{
                padding: "10px 18px",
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
                  Catch the Green Alpha (+10) • Avoid Red Traps (-15)
                </h2>
                <p style={{ fontSize: "12px", color: "#94A3B8", margin: 0 }}>
                  Fast-paced reflex challenge. Tap as many green targets as possible in 15 seconds!
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "20px", fontWeight: "bold", color: "#38BDF8" }}>
                  {score} PTS
                </div>
                <div style={{ fontSize: "12px", color: timeLeft <= 5 ? "#F87171" : "#94A3B8" }}>
                  Time: {timeLeft}s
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
                    {timeLeft === 0 ? `Round Over! Score: ${score} PTS` : "Ready to Test Your Speed?"}
                  </div>
                  <p style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "16px" }}>
                    Beat your high score ({highScore} PTS) or check if you have unclaimed SOL rent!
                  </p>
                  <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                    <button
                      onClick={startGame}
                      style={{
                        background: "#38BDF8",
                        color: "#09090B",
                        fontWeight: "bold",
                        padding: "12px 26px",
                        borderRadius: "10px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      {timeLeft === 0 ? "Play Again ↻" : "Start 15s Round ▶"}
                    </button>
                    {timeLeft === 0 && (
                      <a
                        href={SOLANA_FOUNTAIN_LINK}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          background: "#22C55E",
                          color: "#052E16",
                          fontWeight: "bold",
                          padding: "12px 20px",
                          borderRadius: "10px",
                          textDecoration: "none",
                          fontSize: "14px",
                        }}
                      >
                        Check Unclaimed SOL ↗
                      </a>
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

        {/* TAB 2: AUCTION & ANTIQUE DEAL RADAR */}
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
                Curated Undervalued Auction Lots (Antiques, Property & Tech)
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
                        {lot.category} • {lot.platform} • Ends in {lot.timeLeft}
                      </span>
                      <div style={{ fontSize: "15px", fontWeight: "bold", margin: "4px 0" }}>
                        {lot.title}
                      </div>
                      <div style={{ fontSize: "12px", color: "#94A3B8" }}>
                        Current Bid: <strong style={{ color: "#FFFFFF" }}>${lot.currentBid.toLocaleString()}</strong> • Est. Value:{" "}
                        <strong>${lot.estMarketValue.toLocaleString()}</strong>{" "}
                        <span style={{ color: "#22C55E", fontWeight: "bold" }}>
                          ({discountPct}% Below Est. Value)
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
                      Inspect Lot ↗
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: PROPERTY & STOCK DIVIDEND CALCULATORS */}
        {activeTab === "calculators" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "16px",
            }}
          >
            {/* Real Estate Rental ROI Calculator */}
            <div
              style={{
                background: "#111622",
                border: "1px solid #1E293B",
                borderRadius: "14px",
                padding: "20px",
              }}
            >
              <h3 style={{ fontSize: "16px", margin: "0 0 12px 0", color: "#38BDF8" }}>
                🏢 Real Estate Rental Yield & Payback
              </h3>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                Property Purchase Price ($)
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
                Expected Monthly Rent ($)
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
                Annual Maintenance / Tax ($)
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
                  Net Annual Yield: <strong style={{ color: "#22C55E", fontSize: "16px" }}>{annualYieldPercent}%</strong>
                </div>
                <div style={{ fontSize: "12px", color: "#94A3B8", marginTop: "4px" }}>
                  Full Payback Period: <strong style={{ color: "#FFFFFF" }}>{paybackYears} Years</strong>
                </div>
              </div>
            </div>

            {/* Stock Dividend Compounding Calculator */}
            <div
              style={{
                background: "#111622",
                border: "1px solid #1E293B",
                borderRadius: "14px",
                padding: "20px",
              }}
            >
              <h3 style={{ fontSize: "16px", margin: "0 0 12px 0", color: "#38BDF8" }}>
                📈 Stock Dividend & Compound Estimator
              </h3>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>
                Initial Portfolio ($)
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
                Annual Yield / Return (%)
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
                Holding Duration (Years)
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
                  Projected Value ({yearsHold}y):{" "}
                  <strong style={{ color: "#22C55E", fontSize: "16px" }}>${Number(projectedValue).toLocaleString()}</strong>
                </div>
                <div style={{ fontSize: "12px", color: "#94A3B8", marginTop: "4px" }}>
                  Net Compound Gain:{" "}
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
