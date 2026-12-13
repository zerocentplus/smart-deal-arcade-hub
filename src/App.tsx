import React, { useState, useEffect } from "react";

type TabType = "arcade" | "higherlower" | "auctions" | "calculators";
type LangType = "en" | "es";

interface DealLot {
  id: string;
  category: "Amazon Deals" | "Catawiki" | "Real Estate";
  titleEn: string;
  titleEs: string;
  currentPrice: number;
  estMarketValue: number;
  badgeText: string;
  platform: string;
  affiliateUrl: string;
}

interface PriceItem {
  nameEn: string;
  nameEs: string;
  category: string;
  price: number;
}

interface FeedItem {
  id: number;
  tag: string;
  titleEn: string;
  titleEs: string;
  descEn: string;
  descEs: string;
  ctaEn: string;
  ctaEs: string;
  url: string;
  accent: string;
}

const AMAZON_TAG = "smartdeal0e20-20";

const OKX_REF_LINK = "https://www.okx" + ".com/join/HGME4SXC";
const BYBIT_REF_LINK = "https://www.bybit" + ".com/invite?ref=VWDJQRD";
const BINANCE_REF_LINK =
  "https://www.binance" +
  ".com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_CVXF4&utm_source=referral_entrance";
const SOLANA_FOUNTAIN_LINK = "https://solana-reclaimer" + ".vercel.app/";
const AMAZON_DAILY_DEALS_LINK =
  "https://www.amazon" + ".com/gp/goldbox?tag=" + AMAZON_TAG;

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

const GLOBAL_DEALS: DealLot[] = [
  {
    id: "AMZ-101",
    category: "Amazon Deals",
    titleEn: "Ledger Nano X Crypto Hardware Wallet — Official Store Deal",
    titleEs: "Billetera Hardware Crypto Ledger Nano X — Oferta Oficial",
    currentPrice: 119,
    estMarketValue: 149,
    badgeText: "20% OFF • Prime",
    platform: "Amazon Associates",
    affiliateUrl: "https://www.amazon" + ".com/s?k=Ledger+Nano+X+Crypto+Hardware+Wallet&tag=" + AMAZON_TAG,
  },
  {
    id: "AMZ-102",
    category: "Amazon Deals",
    titleEn: "High-Refresh Pro Gaming & Trading Monitor (27\" QHD 180Hz)",
    titleEs: "Monitor Pro Gaming y Trading 27\" QHD 180Hz",
    currentPrice: 229,
    estMarketValue: 329,
    badgeText: "Top Seller • 30% OFF",
    platform: "Amazon Associates",
    affiliateUrl: "https://www.amazon" + ".com/s?k=27+inch+QHD+180Hz+gaming+monitor&tag=" + AMAZON_TAG,
  },
  {
    id: "AMZ-103",
    category: "Amazon Deals",
    titleEn: "Portable NVMe SSD 2TB Ultra-Fast Cold Backup Drive",
    titleEs: "Disco SSD Portátil NVMe 2TB Ultra Rápido",
    currentPrice: 134,
    estMarketValue: 189,
    badgeText: "Flash Deal",
    platform: "Amazon Associates",
    affiliateUrl: "https://www.amazon" + ".com/s?k=Samsung+T7+Shield+2TB+Portable+SSD&tag=" + AMAZON_TAG,
  },
  {
    id: "AMZ-104",
    category: "Amazon Deals",
    titleEn: "YubiKey 5C NFC Two-Factor Security Key for Exchange Accounts",
    titleEs: "Llave de Seguridad YubiKey 5C NFC para Cuentas Cripto",
    currentPrice: 55,
    estMarketValue: 70,
    badgeText: "Security Pick",
    platform: "Amazon Associates",
    affiliateUrl: "https://www.amazon" + ".com/s?k=YubiKey+5C+NFC&tag=" + AMAZON_TAG,
  },
  {
    id: "CAT-301",
    category: "Catawiki",
    titleEn: "Signed First-Edition Numismatic Atlas & Silver Coin Set",
    titleEs: "Atlas Numismático Primera Edición y Set de Monedas de Plata",
    currentPrice: 210,
    estMarketValue: 430,
    badgeText: "Expert Verified",
    platform: "Catawiki Collectibles",
    affiliateUrl: "https://www.catawiki" + ".com/en/c/127-coins-banknotes",
  },
  {
    id: "EST-401",
    category: "Real Estate",
    titleEn: "Studio Apartment — High-Yield Tourist District (Auction Lot)",
    titleEs: "Apartamento Estudio — Zona Turística de Alta Rentabilidad",
    currentPrice: 38500,
    estMarketValue: 49000,
    badgeText: "11.4% Est. ROI",
    platform: "Public Property Auction",
    affiliateUrl: "https://www.eauction" + ".ge/",
  },
];

const BASE_FEED_ITEMS: FeedItem[] = [
  {
    id: 1,
    tag: "TRENDING HARDWARE DEAL",
    titleEn: "Why Pro Traders Use Offline Hardware Wallets in 2026",
    titleEs: "Por qué los traders profesionales usan billeteras físicas en 2026",
    descEn: "Browser extensions are the #1 target for drainers. Compare top-rated cold storage devices currently discounted on Amazon.",
    descEs: "Las extensiones son el objetivo #1. Compara billeteras frías con descuento en Amazon.",
    ctaEn: "Check Amazon Hardware Deals →",
    ctaEs: "Ver Ofertas en Amazon →",
    url: "https://www.amazon" + ".com/s?k=crypto+hardware+wallet&tag=" + AMAZON_TAG,
    accent: "#FBBF24",
  },
  {
    id: 2,
    tag: "SOLANA WALLET HYGIENE",
    titleEn: "Did You Know Empty Solana Token Accounts Lock Your SOL?",
    titleEs: "¿Sabías que las cuentas vacías de Solana bloquean tu SOL?",
    descEn: "Every meme coin or airdrop creates a token account holding ~0.002 SOL rent. Reclaim your locked SOL in 1 click.",
    descEs: "Cada airdrop bloquea ~0.002 SOL. Recupera tu SOL bloqueado en 1 clic.",
    ctaEn: "Scan & Reclaim Free SOL →",
    ctaEs: "Recuperar SOL Gratis →",
    url: SOLANA_FOUNTAIN_LINK,
    accent: "#22D3EE",
  },
  {
    id: 3,
    tag: "EXCHANGE BONUS RADAR",
    titleEn: "New User Mystery Box & Fee Rebate Pool (OKX)",
    titleEs: "Caja Misteriosa y Reembolso de Comisiones (OKX)",
    descEn: "Activate verified partner code HGME4SXC when creating a new account to unlock mystery boxes and lower spot fees.",
    descEs: "Activa el código HGME4SXC para desbloquear cajas misteriosas y menores comisiones.",
    ctaEn: "Claim OKX Bonus →",
    ctaEs: "Reclamar Bono OKX →",
    url: OKX_REF_LINK,
    accent: "#34D399",
  },
  {
    id: 4,
    tag: "TECH & GAMING SETUP",
    titleEn: "Top 10 Under-$150 Desk & Trading Upgrades This Week",
    titleEs: "Top 10 mejoras de escritorio y trading por menos de $150",
    descEn: "Mechanical keyboards, multi-monitor arms, and NVMe backup drives selected from Amazon Lightning Deals.",
    descEs: "Teclados mecánicos, brazos para monitores y discos NVMe en oferta relámpago.",
    ctaEn: "Browse Amazon Lightning Deals →",
    ctaEs: "Ver Ofertas Relámpago →",
    url: AMAZON_DAILY_DEALS_LINK,
    accent: "#FBBF24",
  },
  {
    id: 5,
    tag: "BINANCE REWARDS",
    titleEn: "Earn USDC Together: Verified Refer2Earn Campaign",
    titleEs: "Gana USDC: Campaña Verificada Refer2Earn",
    descEn: "Join through the official Binance partner portal to qualify for seasonal USDC reward vouchers.",
    descEs: "Únete a través del portal oficial para calificar a cupones de recompensa USDC.",
    ctaEn: "Open Binance Reward Box →",
    ctaEs: "Abrir Caja Binance →",
    url: BINANCE_REF_LINK,
    accent: "#FDE047",
  },
  {
    id: 6,
    tag: "BYBIT WELCOME POOL",
    titleEn: "Bybit New Trader Deposit & Volume Milestone Rewards",
    titleEs: "Recompensas por Depósito y Volumen en Bybit",
    descEn: "Register with partner referral VWDJQRD to access tiered welcome bonuses and derivatives fee discounts.",
    descEs: "Regístrate con el código VWDJQRD para acceder a bonos de bienvenida.",
    ctaEn: "Activate Bybit Rewards →",
    ctaEs: "Activar Recompensas Bybit →",
    url: BYBIT_REF_LINK,
    accent: "#FB923C",
  },
];

export default function SmartDealAndArcadeHub() {
  const [lang, setLang] = useState<LangType>("en");
  const [activeTab, setActiveTab] = useState<TabType>("arcade");
  const [copiedMsg, setCopiedMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [feedPages, setFeedPages] = useState(1);

  // --- AUTO INFINITE SCROLL LISTENER ---
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 250
      ) {
        setFeedPages((prev) => (prev < 10 ? prev + 1 : prev));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const infiniteFeed: FeedItem[] = [];
  for (let p = 0; p < feedPages; p++) {
    BASE_FEED_ITEMS.forEach((item, idx) => {
      infiniteFeed.push({
        ...item,
        id: p * 100 + idx + 1,
      });
    });
  }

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
    const top = Math.floor(Math.random() * 70) + 12;
    const left = Math.floor(Math.random() * 72) + 12;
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

  // --- GAME 2: HIGHER OR LOWER ---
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

  // --- MULTI-PLATFORM VIRAL SHARE ---
  const getShareUrl = (platform: string) => {
    const siteUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://smart-deal-arcade-hub" + ".vercel.app";
    const text =
      lang === "en"
        ? `Can you beat my score in this 15s Market Reflex Game & Asset Price Challenge?`
        : `¿Puedes superar mi puntuación en este juego de reflejos financieros?`;

    if (platform === "x") {
      return `https://twitter.com{encodeURIComponent(text)}&url=${encodeURIComponent(siteUrl)}`;
    }
    if (platform === "fb") {
      return `https://facebook.com{encodeURIComponent(siteUrl)}`;
    }
    if (platform === "tg") {
      return `https://t.me{encodeURIComponent(siteUrl)}&text=${encodeURIComponent(text)}`;
    }
    if (platform === "wa") {
      return `https://whatsapp.com{encodeURIComponent(text + " " + siteUrl)}`;
    }
    if (platform === "reddit") {
      return `https://reddit.com{encodeURIComponent(siteUrl)}&title=${encodeURIComponent(text)}`;
    }
    return siteUrl;
  };

  const copyViralCaption = (platformName: string) => {
    const siteUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://smart-deal-arcade-hub" + ".vercel.app";
    const caption =
      lang === "en"
        ? `⚡ 15s Market Reflex Challenge + Today's Top Tech & Crypto Deals! Test your reaction speed free: ${siteUrl}`
        : `⚡ ¡Desafío de Reflejos de Mercado 15s + Mejores Ofertas! Prueba tu velocidad gratis: ${siteUrl}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(caption);
      setCopiedMsg(
        lang === "en"
          ? `Viral post & link copied for ${platformName}! Paste it in your Bio, Reel, or post.`
          : `¡Texto y enlace copiados para ${platformName}! Pégalo en tu publicación.`
      );
      setTimeout(() => setCopiedMsg(""), 4500);
    }
  };

  const handleAmazonSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim() || "today deals";
    const url =
      "https://www.amazon" +
      ".com/s?k=" +
      encodeURIComponent(q) +
      "&tag=" +
      AMAZON_TAG;
    window.open(url, "_blank", "noopener,noreferrer");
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

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0B0E14",
        color: "#F1F5F9",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        paddingBottom: "80px",
      }}
    >
      {/* HEADER */}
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
            maxWidth: "1152px",
            margin: "0 auto",
            padding: "14px 16px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #34D399, #22D3EE)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#020617",
                fontWeight: 900,
                fontSize: "18px",
              }}
            >
              $
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: "17px", fontWeight: 800, color: "#FFFFFF" }}>
                {lang === "en"
                  ? "Market Reflex Arcade & Deal Aggregator"
                  : "Arcade Financiero y Radar de Ofertas"}
              </h1>
              <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#94A3B8" }}>
                {lang === "en"
                  ? "Play Free Games • Infinite Deal Feed • Claim Verified Bonuses"
                  : "Juegos Gratis • Feed Infinito de Ofertas • Reclama Bonos"}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <a
              href={AMAZON_DAILY_DEALS_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "7px 12px",
                borderRadius: "8px",
                backgroundColor: "#FBBF24",
                color: "#020617",
                fontWeight: 800,
                fontSize: "12px",
                textDecoration: "none",
              }}
            >
              Amazon Deals
            </a>
            <a
              href={OKX_REF_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "7px 12px",
                borderRadius: "8px",
                backgroundColor: "#10B981",
                color: "#020617",
                fontWeight: 800,
                fontSize: "12px",
                textDecoration: "none",
              }}
            >
              OKX Bonus
            </a>
            <a
              href={BYBIT_REF_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "7px 12px",
                borderRadius: "8px",
                backgroundColor: "rgba(245, 158, 11, 0.15)",
                border: "1px solid rgba(251, 191, 36, 0.45)",
                color: "#FCD34D",
                fontWeight: 700,
                fontSize: "12px",
                textDecoration: "none",
              }}
            >
              Bybit Bonus
            </a>
            <a
              href={BINANCE_REF_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "7px 12px",
                borderRadius: "8px",
                backgroundColor: "rgba(234, 179, 8, 0.15)",
                border: "1px solid rgba(250, 204, 21, 0.45)",
                color: "#FDE047",
                fontWeight: 700,
                fontSize: "12px",
                textDecoration: "none",
              }}
            >
              Binance Box
            </a>
            <a
              href={SOLANA_FOUNTAIN_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "7px 12px",
                borderRadius: "8px",
                backgroundColor: "rgba(6, 182, 212, 0.15)",
                border: "1px solid rgba(34, 211, 238, 0.45)",
                color: "#22D3EE",
                fontWeight: 700,
                fontSize: "12px",
                textDecoration: "none",
              }}
            >
              Find Free SOL
            </a>
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              style={{
                padding: "7px 10px",
                borderRadius: "8px",
                backgroundColor: "#1E293B",
                border: "1px solid #334155",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              {lang === "en" ? "ES" : "EN"}
            </button>
          </div>
        </div>
      </header>

      {copiedMsg && (
        <div style={{ maxWidth: "1152px", margin: "12px auto 0", padding: "0 16px" }}>
          <div
            style={{
              backgroundColor: "rgba(16, 185, 129, 0.18)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#6EE7B7",
              fontSize: "12px",
              fontWeight: 700,
              padding: "10px 16px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            {copiedMsg}
          </div>
        </div>
      )}

      {/* TABS */}
      <div style={{ maxWidth: "1152px", margin: "20px auto 0", padding: "0 16px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "8px",
            backgroundColor: "#121722",
            padding: "6px",
            borderRadius: "14px",
            border: "1px solid #1E293B",
          }}
        >
          <button
            onClick={() => setActiveTab("arcade")}
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "none",
              fontWeight: 800,
              fontSize: "13px",
              cursor: "pointer",
              backgroundColor: activeTab === "arcade" ? "#10B981" : "transparent",
              color: activeTab === "arcade" ? "#020617" : "#94A3B8",
            }}
          >
            {lang === "en" ? "15s Reflex Game" : "Juego Reflejos 15s"}
          </button>
          <button
            onClick={() => setActiveTab("higherlower")}
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "none",
              fontWeight: 800,
              fontSize: "13px",
              cursor: "pointer",
              backgroundColor: activeTab === "higherlower" ? "#A855F7" : "transparent",
              color: activeTab === "higherlower" ? "#FFFFFF" : "#94A3B8",
            }}
          >
            {lang === "en" ? "Higher or Lower (Game 2)" : "Mayor o Menor (Juego 2)"}
          </button>
          <button
            onClick={() => setActiveTab("auctions")}
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "none",
              fontWeight: 800,
              fontSize: "13px",
              cursor: "pointer",
              backgroundColor: activeTab === "auctions" ? "#FBBF24" : "transparent",
              color: activeTab === "auctions" ? "#020617" : "#94A3B8",
            }}
          >
            {lang === "en" ? "Global Deals & Auctions" : "Ofertas Globales y Subastas"}
          </button>
          <button
            onClick={() => setActiveTab("calculators")}
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "none",
              fontWeight: 800,
              fontSize: "13px",
              cursor: "pointer",
              backgroundColor: activeTab === "calculators" ? "#22D3EE" : "transparent",
              color: activeTab === "calculators" ? "#020617" : "#94A3B8",
            }}
          >
            {lang === "en" ? "Property & Stock ROI Tools" : "Calculadoras ROI"}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: "1152px", margin: "0 auto", padding: "24px 16px" }}>
        {/* TAB 1: ARCADE */}
        {activeTab === "arcade" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            <div style={cardStyle}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", gap: "12px", flexWrap: "wrap" }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#FFFFFF" }}>
                    {lang === "en" ? "15-Second Market Reflex Challenge" : "Desafío de Reflejos (15s)"}
                  </h2>
                  <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94A3B8" }}>
                    {lang === "en"
                      ? "Tap green profit gems (+10) and avoid red rug traps (-15)!"
                      : "¡Toca las gemas verdes (+10) y evita las trampas rojas (-15)!"}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "16px", textAlign: "right" }}>
                  <div>
                    <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Time</div>
                    <div style={{ fontSize: "20px", fontWeight: 900, color: "#FBBF24" }}>{timeLeft}s</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Score</div>
                    <div style={{ fontSize: "20px", fontWeight: 900, color: "#34D399" }}>{score}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Best</div>
                    <div style={{ fontSize: "20px", fontWeight: 900, color: "#22D3EE" }}>{highScore}</div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  height: "300px",
                  backgroundColor: "#090C12",
                  borderRadius: "12px",
                  border: "1px solid #1E293B",
                  overflow: "hidden",
                  userSelect: "none",
                }}
              >
                {!playing ? (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "24px",
                      textAlign: "center",
                    }}
                  >
                    <p style={{ fontSize: "14px", color: "#CBD5E1", marginBottom: "16px", maxWidth: "400px" }}>
                      {score > 0
                        ? lang === "en"
                          ? `Round Finished! You scored ${score} points. Share to social feeds or scroll down for live drops.`
                          : `¡Ronda terminada! Lograste ${score} puntos.`
                        : lang === "en"
                        ? "Test your trading reaction speed in 15 seconds. Free to play, no login required."
                        : "Pon a prueba tu velocidad de reacción en 15 segundos. Gratis y sin registro."}
                    </p>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
                      <button
                        onClick={startGame}
                        style={{
                          padding: "12px 24px",
                          borderRadius: "12px",
                          border: "none",
                          backgroundColor: "#10B981",
                          color: "#020617",
                          fontWeight: 900,
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      >
                        {score > 0
                          ? lang === "en" ? "Play Again" : "Jugar de Nuevo"
                          : lang === "en" ? "Start 15s Round" : "Iniciar Ronda de 15s"}
                      </button>
                      <button
                        onClick={() => copyViralCaption("TikTok / Reels / Shorts")}
                        style={{
                          padding: "12px 20px",
                          borderRadius: "12px",
                          backgroundColor: "#1E293B",
                          border: "1px solid #334155",
                          color: "#FFFFFF",
                          fontWeight: 700,
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      >
                        {lang === "en" ? "Copy Viral Post & Link" : "Copiar Enlace Viral"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleTargetClick}
                    style={{
                      position: "absolute",
                      top: `${targetPos.top}%`,
                      left: `${targetPos.left}%`,
                      transform: "translate(-50%, -50%)",
                      width: "56px",
                      height: "56px",
                      borderRadius: "9999px",
                      border: "none",
                      fontWeight: 900,
                      fontSize: "13px",
                      cursor: "pointer",
                      backgroundColor: targetType === "gem" ? "#34D399" : "#F43F5E",
                      color: targetType === "gem" ? "#020617" : "#FFFFFF",
                      boxShadow: targetType === "gem" ? "0 0 18px rgba(52, 211, 153, 0.5)" : "0 0 18px rgba(244, 63, 94, 0.5)",
                    }}
                  >
                    {targetType === "gem" ? "+10" : "-15"}
                  </button>
                )}
              </div>
            </div>

            {/* SIDEBAR */}
            <div style={{ ...cardStyle, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <span
                  style={{
                    display: "inline-block",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    backgroundColor: "rgba(251, 191, 36, 0.12)",
                    color: "#FBBF24",
                    fontSize: "11px",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    marginBottom: "8px",
                  }}
                >
                  {lang === "en" ? "Smart Deal Finder" : "Buscador de Ofertas"}
                </span>
                <h3 style={{ margin: "0 0 6px", fontSize: "16px", fontWeight: 800, color: "#FFFFFF" }}>
                  {lang === "en" ? "Search Any Amazon Discount" : "Busca Cualquier Oferta en Amazon"}
                </h3>
                <form onSubmit={handleAmazonSearch} style={{ display: "flex", gap: "6px", marginBottom: "14px" }}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === "en" ? "e.g. Ledger, RTX 4070, iPhone..." : "ej. Ledger, Monitor, SSD..."}
                    style={{
                      flex: 1,
                      padding: "9px 12px",
                      borderRadius: "10px",
                      backgroundColor: "#090C12",
                      border: "1px solid #334155",
                      color: "#FFFFFF",
                      fontSize: "12px",
                      outline: "none",
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: "9px 14px",
                      borderRadius: "10px",
                      border: "none",
                      backgroundColor: "#FBBF24",
                      color: "#020617",
                      fontWeight: 800,
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    {lang === "en" ? "Find" : "Buscar"}
                  </button>
                </form>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <a
                    href={AMAZON_DAILY_DEALS_LINK}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "block",
                      padding: "12px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(251, 191, 36, 0.15)",
                      border: "1px solid rgba(251, 191, 36, 0.45)",
                      textDecoration: "none",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: 800, fontSize: "14px", color: "#FCD34D" }}>Amazon Today&apos;s Deals</span>
                      <span style={{ fontSize: "12px", fontWeight: 800, color: "#FFFFFF" }}>Up to 45% OFF →</span>
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#CBD5E1" }}>
                      Tech, hardware wallets, monitors &amp; daily lightning deals
                    </p>
                  </a>

                  <a
                    href={OKX_REF_LINK}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "block",
                      padding: "12px",
                      borderRadius: "12px",
                      backgroundColor: "#090C12",
                      border: "1px solid #1E293B",
                      textDecoration: "none",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: 700, fontSize: "14px", color: "#FFFFFF" }}>OKX Mystery Box</span>
                      <span style={{ fontSize: "12px", fontWeight: 800, color: "#34D399" }}>Code: HGME4SXC →</span>
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#94A3B8" }}>
                      New user mystery box &amp; trading fee rebates
                    </p>
                  </a>

                  <a
                    href={BYBIT_REF_LINK}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "block",
                      padding: "12px",
                      borderRadius: "12px",
                      backgroundColor: "#090C12",
                      border: "1px solid #1E293B",
                      textDecoration: "none",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: 700, fontSize: "14px", color: "#FFFFFF" }}>Bybit Welcome Rewards</span>
                      <span style={{ fontSize: "12px", fontWeight: 800, color: "#FBBF24" }}>Ref: VWDJQRD →</span>
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#94A3B8" }}>
                      Deposit &amp; trade bonus pool for new accounts
                    </p>
                  </a>
                </div>
              </div>

              <div style={{ marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #1E293B", fontSize: "11px", color: "#64748B" }}>
                As an Amazon Associate, we earn from qualifying purchases.
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HIGHER OR LOWER */}
        {activeTab === "higherlower" && (
          <div style={cardStyle}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 800, color: "#FFFFFF" }}>
                  {lang === "en" ? "Higher or Lower: Real-World Asset Price Challenge" : "Mayor o Menor: Precios Reales"}
                </h2>
                <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94A3B8" }}>
                  {lang === "en"
                    ? "Guess if the next asset, antique, or tech item costs MORE or LESS!"
                    : "¡Adivina si el siguiente activo cuesta MÁS o MENOS!"}
                </p>
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <div style={{ backgroundColor: "#090C12", padding: "8px 16px", borderRadius: "12px", border: "1px solid #1E293B", textAlign: "center" }}>
                  <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Streak</div>
                  <div style={{ fontSize: "18px", fontWeight: 900, color: "#C084FC" }}>{streak}</div>
                </div>
                <div style={{ backgroundColor: "#090C12", padding: "8px 16px", borderRadius: "12px", border: "1px solid #1E293B", textAlign: "center" }}>
                  <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Best</div>
                  <div style={{ fontSize: "18px", fontWeight: 900, color: "#34D399" }}>{bestStreak}</div>
                </div>
              </div>
            </div>

            {!hlGameOver ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
                <div style={{ backgroundColor: "#090C12", border: "1px solid #1E293B", borderRadius: "16px", padding: "24px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 800, textTransform: "uppercase", color: "#22D3EE" }}>
                    {PRICE_ITEMS[currentIdx].category}
                  </span>
                  <h3 style={{ margin: "8px 0 24px", fontSize: "20px", fontWeight: 800, color: "#FFFFFF" }}>
                    {lang === "en" ? PRICE_ITEMS[currentIdx].nameEn : PRICE_ITEMS[currentIdx].nameEs}
                  </h3>
                  <div style={{ fontSize: "11px", color: "#94A3B8", textTransform: "uppercase" }}>Market Value</div>
                  <div style={{ fontSize: "32px", fontWeight: 900, color: "#34D399", marginTop: "4px" }}>
                    ${PRICE_ITEMS[currentIdx].price.toLocaleString()}
                  </div>
                </div>

                <div style={{ backgroundColor: "#090C12", border: "1px solid rgba(168, 85, 247, 0.45)", borderRadius: "16px", padding: "24px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 800, textTransform: "uppercase", color: "#C084FC" }}>
                    {PRICE_ITEMS[nextIdx].category}
                  </span>
                  <h3 style={{ margin: "8px 0 24px", fontSize: "20px", fontWeight: 800, color: "#FFFFFF" }}>
                    {lang === "en" ? PRICE_ITEMS[nextIdx].nameEn : PRICE_ITEMS[nextIdx].nameEs}
                  </h3>
                  <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "12px" }}>
                    {lang === "en"
                      ? `Is its value HIGHER or LOWER than $${PRICE_ITEMS[currentIdx].price.toLocaleString()}?`
                      : `¿Es MAYOR o MENOR que $${PRICE_ITEMS[currentIdx].price.toLocaleString()}?`}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <button
                      onClick={() => handleHigherLowerGuess("higher")}
                      style={{
                        padding: "12px",
                        borderRadius: "12px",
                        border: "none",
                        backgroundColor: "#10B981",
                        color: "#020617",
                        fontWeight: 900,
                        fontSize: "14px",
                        cursor: "pointer",
                      }}
                    >
                      ▲ {lang === "en" ? "HIGHER" : "MAYOR"}
                    </button>
                    <button
                      onClick={() => handleHigherLowerGuess("lower")}
                      style={{
                        padding: "12px",
                        borderRadius: "12px",
                        border: "none",
                        backgroundColor: "#F43F5E",
                        color: "#FFFFFF",
                        fontWeight: 900,
                        fontSize: "14px",
                        cursor: "pointer",
                      }}
                    >
                      ▼ {lang === "en" ? "LOWER" : "MENOR"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: "#090C12", border: "1px solid #1E293B", borderRadius: "16px", padding: "32px", textAlign: "center" }}>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#FB7185", textTransform: "uppercase" }}>
                  {lang === "en" ? "Wrong Guess!" : "¡Fallaste!"}
                </div>
                <h3 style={{ margin: "6px 0", fontSize: "24px", fontWeight: 900, color: "#FFFFFF" }}>
                  {lang === "en" ? `Final Price Streak: ${streak}` : `Racha Final: ${streak}`}
                </h3>
                <p style={{ fontSize: "14px", color: "#94A3B8", marginBottom: "20px" }}>
                  {lang === "en" ? PRICE_ITEMS[nextIdx].nameEn : PRICE_ITEMS[nextIdx].nameEs} costs{" "}
                  <span style={{ color: "#34D399", fontWeight: 800 }}>${PRICE_ITEMS[nextIdx].price.toLocaleString()}</span>
                </p>
                <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                  <button
                    onClick={restartHigherLower}
                    style={{
                      padding: "12px 24px",
                      borderRadius: "12px",
                      border: "none",
                      backgroundColor: "#A855F7",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    {lang === "en" ? "Play Again" : "Jugar de Nuevo"}
                  </button>
                  <button
                    onClick={() => copyViralCaption("Social Feeds")}
                    style={{
                      padding: "12px 20px",
                      borderRadius: "12px",
                      backgroundColor: "#1E293B",
                      border: "1px solid #334155",
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    {lang === "en" ? "Share Challenge" : "Compartir Desafío"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: GLOBAL DEALS & AUCTIONS */}
        {activeTab === "auctions" && (
          <div>
            <div style={{ ...cardStyle, marginBottom: "16px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 800, color: "#FFFFFF" }}>
                  {lang === "en" ? "Verified Amazon Deals, Collectibles & Property Lots" : "Ofertas Amazon, Coleccionables y Propiedades"}
                </h2>
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#94A3B8" }}>
                  {lang === "en"
                    ? "Curated Amazon tech discounts, Catawiki verified collectibles & property auctions"
                    : "Descuentos verificados de Amazon, coleccionables Catawiki y propiedades"}
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["All", "Amazon Deals", "Catawiki", "Real Estate"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setLotFilter(cat)}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "8px",
                      border: "none",
                      fontSize: "12px",
                      fontWeight: 800,
                      cursor: "pointer",
                      backgroundColor: lotFilter === cat ? "#FBBF24" : "#1E293B",
                      color: lotFilter === cat ? "#020617" : "#CBD5E1",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "16px" }}>
              {filteredLots.map((lot) => {
                const discount = Math.round(((lot.estMarketValue - lot.currentPrice) / lot.estMarketValue) * 100);
                return (
                  <div key={lot.id} style={{ ...cardStyle, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 800,
                            padding: "4px 8px",
                            borderRadius: "6px",
                            backgroundColor: "rgba(6, 182, 212, 0.14)",
                            color: "#22D3EE",
                          }}
                        >
                          {lot.category} • {lot.platform}
                        </span>
                        <span style={{ fontSize: "12px", fontWeight: 800, color: "#FBBF24" }}>{lot.badgeText}</span>
                      </div>
                      <h3 style={{ margin: "0 0 14px", fontSize: "15px", fontWeight: 700, color: "#FFFFFF" }}>
                        {lang === "en" ? lot.titleEn : lot.titleEs}
                      </h3>
                    </div>

                    <div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr 1fr",
                          gap: "8px",
                          backgroundColor: "#090C12",
                          padding: "12px",
                          borderRadius: "12px",
                          border: "1px solid #1E293B",
                          marginBottom: "12px",
                        }}
                      >
                        <div>
                          <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Current</div>
                          <div style={{ fontSize: "14px", fontWeight: 900, color: "#FFFFFF" }}>${lot.currentPrice.toLocaleString()}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Est. Value</div>
                          <div style={{ fontSize: "14px", fontWeight: 700, color: "#CBD5E1" }}>${lot.estMarketValue.toLocaleString()}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Savings</div>
                          <div style={{ fontSize: "14px", fontWeight: 900, color: "#34D399" }}>-{discount}%</div>
                        </div>
                      </div>

                      <a
                        href={lot.affiliateUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: "block",
                          width: "100%",
                          textAlign: "center",
                          padding: "10px",
                          borderRadius: "10px",
                          backgroundColor: "#FBBF24",
                          color: "#020617",
                          fontWeight: 800,
                          fontSize: "12px",
                          textDecoration: "none",
                        }}
                      >
                        {lang === "en" ? "View Verified Deal ↗" : "Ver Oferta Verificada ↗"}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: CALCULATORS */}
        {activeTab === "calculators" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            <div style={cardStyle}>
              <h3 style={{ margin: "0 0 4px", fontSize: "16px", fontWeight: 800, color: "#FFFFFF" }}>
                {lang === "en" ? "Real Estate & Auction Lot ROI Calculator" : "Calculadora ROI Inmobiliario"}
              </h3>
              <p style={{ margin: "0 0 16px", fontSize: "12px", color: "#94A3B8" }}>
                {lang === "en" ? "Calculate net annual rental yield and payback years." : "Calcula el rendimiento neto anual."}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
                <div>
                  <label style={{ fontSize: "12px", color: "#CBD5E1", display: "block", marginBottom: "4px" }}>
                    Purchase Price (\$): <strong style={{ color: "#FFFFFF" }}>${propertyPrice.toLocaleString()}</strong>
                  </label>
                  <input type="range" min={15000} max={250000} step={2500} value={propertyPrice} onChange={(e) => setPropertyPrice(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "#CBD5E1", display: "block", marginBottom: "4px" }}>
                    Expected Monthly Rent (\$): <strong style={{ color: "#FFFFFF" }}>${monthlyRent}</strong>
                  </label>
                  <input type="range" min={150} max={3000} step={50} value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "#CBD5E1", display: "block", marginBottom: "4px" }}>
                    Annual Expenses (\$): <strong style={{ color: "#FFFFFF" }}>${annualExpenses}</strong>
                  </label>
                  <input type="range" min={0} max={5000} step={100} value={annualExpenses} onChange={(e) => setAnnualExpenses(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", backgroundColor: "#090C12", padding: "16px", borderRadius: "12px", border: "1px solid #1E293B" }}>
                <div>
                  <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Net / Year</div>
                  <div style={{ fontSize: "16px", fontWeight: 900, color: "#34D399" }}>${netAnnualIncome.toLocaleString()}</div>
                </div>
                <div>
                  <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Yield</div>
                  <div style={{ fontSize: "16px", fontWeight: 900, color: "#22D3EE" }}>{annualYieldPercent}%</div>
                </div>
                <div>
                  <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Payback</div>
                  <div style={{ fontSize: "16px", fontWeight: 900, color: "#FBBF24" }}>{paybackYears} yrs</div>
                </div>
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ margin: "0 0 4px", fontSize: "16px", fontWeight: 800, color: "#FFFFFF" }}>
                {lang === "en" ? "Compound Yield & Dividend Growth Simulator" : "Simulador de Interés Compuesto"}
              </h3>
              <p style={{ margin: "0 0 16px", fontSize: "12px", color: "#94A3B8" }}>
                {lang === "en" ? "Project long-term portfolio growth with reinvested yields." : "Proyecta el crecimiento a largo plazo."}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
                <div>
                  <label style={{ fontSize: "12px", color: "#CBD5E1", display: "block", marginBottom: "4px" }}>
                    Initial Capital (\$): <strong style={{ color: "#FFFFFF" }}>${stockInvest.toLocaleString()}</strong>
                  </label>
                  <input type="range" min={500} max={50000} step={500} value={stockInvest} onChange={(e) => setStockInvest(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "#CBD5E1", display: "block", marginBottom: "4px" }}>
                    Annual Return (%): <strong style={{ color: "#FFFFFF" }}>{dividendYield}%</strong>
                  </label>
                  <input type="range" min={2} max={25} step={0.5} value={dividendYield} onChange={(e) => setDividendYield(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "#CBD5E1", display: "block", marginBottom: "4px" }}>
                    Years: <strong style={{ color: "#FFFFFF" }}>{yearsHold} yrs</strong>
                  </label>
                  <input type="range" min={1} max={20} step={1} value={yearsHold} onChange={(e) => setYearsHold(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", backgroundColor: "#090C12", padding: "16px", borderRadius: "12px", border: "1px solid #1E293B" }}>
                <div>
                  <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Projected Total</div>
                  <div style={{ fontSize: "18px", fontWeight: 900, color: "#34D399" }}>${Number(projectedValue).toLocaleString()}</div>
                </div>
                <div>
                  <div style={{ fontSize: "10px", color: "#94A3B8", textTransform: "uppercase" }}>Net Profit</div>
                  <div style={{ fontSize: "18px", fontWeight: 900, color: "#22D3EE" }}>+${Number(totalProfit).toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MULTI-PLATFORM SOCIAL VIRAL BAR */}
        <section style={{ ...cardStyle, marginTop: "28px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <span style={{ fontSize: "11px", fontWeight: 800, color: "#22D3EE", textTransform: "uppercase" }}>
                {lang === "en" ? "Multi-Platform Traffic & Share Engine" : "Compartir en Redes Sociales"}
              </span>
              <h3 style={{ margin: "2px 0 0", fontSize: "1
"wrap",
justifyContent: "space-between",
alignItems: "center",
gap: "16px",
}}
>
{item.tag}
{lang === "en" ? item.titleEn : item.titleEs}
{lang === "en" ? item.descEn : item.descEs}
{lang === "en" ? item.ctaEn : item.ctaEs}
{(index + 1) % 2 === 0 && (
Sponsored Partner Placement • Ready for Adsterra / Monetag Display Banner (#{(index + 1) / 2})
)}
</React.Fragment>))}
{visibleFeedCount < SCROLL_FEED_ITEMS.length && (
setVisibleFeedCount(SCROLL_FEED_ITEMS.length)}
style={{
padding: "12px 28px",
borderRadius: "12px",
backgroundColor: "#1E293B",
border: "1px solid #334155",
color: "#FFFFFF",
fontWeight: 800,
fontSize: "13px",
cursor: "pointer",
}}
>
{lang === "en" ? "Load More Trending Drops ↓" : "Cargar Más Ofertas ↓"}
)}
{lang === "en"
? "🔥 Limited Time: Up to 45% OFF Tech & Crypto Hardware on Amazon"
: "🔥 Tiempo Limitado: Hasta 45% de descuento en tecnología en Amazon"}
{lang === "en" ? "Claim Deal ↗" : "Ver Oferta ↗"}
);
}
