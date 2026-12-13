import React, { useState, useEffect } from "react";

type TabType = "arcade" | "higherlower" | "auctions" | "calculators";
type LangType = "en" | "es";

interface DealLot {
  id: string;
  category: "Amazon Deals" | "eBay Auctions" | "Catawiki" | "Real Estate";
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

const AMAZON_TAG = "smartdeal0e20-20";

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
    id: "EBY-201",
    category: "eBay Auctions",
    titleEn: "1920s Mechanical Chronometer Pocket Watch (Verified Movement)",
    titleEs: "Reloj de Bolsillo Cronómetro Mecánico 1920s (Verificado)",
    currentPrice: 340,
    estMarketValue: 620,
    badgeText: "Ends in 02h 14m",
    platform: "eBay Auctions",
    affiliateUrl: "https://www.ebay" + ".com/sch/i.html?_nkw=vintage+mechanical+chronometer+pocket+watch",
  },
  {
    id: "EBY-202",
    category: "eBay Auctions",
    titleEn: "Refurbished Enterprise GPU Workstation Node (RTX Series)",
    titleEs: "Estación de Trabajo GPU Reacondicionada (Serie RTX)",
    currentPrice: 1150,
    estMarketValue: 1850,
    badgeText: "Ends in 00h 48m",
    platform: "eBay Tech Auctions",
    affiliateUrl: "https://www.ebay" + ".com/sch/i.html?_nkw=NVIDIA+RTX+workstation+GPU",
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

// ოფიციალური პარტნიორული და რეფერალური ბმულები
const OKX_REF_LINK = "https://www.okx" + ".com/join/HGME4SXC";
const BYBIT_REF_LINK = "https://www.bybit" + ".com/invite?ref=VWDJQRD";
const BINANCE_REF_LINK =
  "https://www.binance" +
  ".com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_CVXF4&utm_source=referral_entrance";
const SOLANA_FOUNTAIN_LINK = "https://solana-reclaimer" + ".vercel.app/";
const AMAZON_DAILY_DEALS_LINK =
  "https://www.amazon" + ".com/gp/goldbox?tag=" + AMAZON_TAG;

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

  // --- DEALS & AUCTION FILTER STATE ---
  const [lotFilter, setLotFilter] = useState<string>("All");
  const filteredLots =
    lotFilter === "All"
      ? GLOBAL_DEALS
      : GLOBAL_DEALS.filter((l) => l.category === lotFilter);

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
  ).toFixed(0);
  const totalProfit = (Number(projectedValue) - stockInvest).toFixed(0);

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-100 font-sans">
      {/* TOP BAR */}
      <header className="border-b border-slate-800 bg-[#0F131C]/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-slate-950 font-black text-lg">
              $
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight text-white">
                {lang === "en"
                  ? "Market Reflex Arcade & Deal Aggregator"
                  : "Arcade Financiero y Radar de Ofertas"}
              </h1>
              <p className="text-xs text-slate-400">
                {lang === "en"
                  ? "Play Free Games • Track Global Deals & Auctions • Claim Bonuses"
                  : "Juegos Gratis • Ofertas Globales y Subastas • Reclama Bonos"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={AMAZON_DAILY_DEALS_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition"
            >
              Amazon Deals
            </a>
            <a
              href={OKX_REF_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"
            >
              OKX Bonus
            </a>
            <a
              href={BYBIT_REF_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 hover:bg-amber-500/30 font-bold text-xs transition"
            >
              Bybit Bonus
            </a>
            <a
              href={BINANCE_REF_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-yellow-500/20 border border-yellow-400/50 text-yellow-300 hover:bg-yellow-500/30 font-bold text-xs transition"
            >
              Binance Box
            </a>
            <a
              href={SOLANA_FOUNTAIN_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/30 font-bold text-xs transition"
            >
              Find Free SOL
            </a>
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700 text-white"
            >
              {lang === "en" ? "ES" : "EN"}
            </button>
          </div>
        </div>
      </header>

      {copiedMsg && (
        <div className="max-w-6xl mx-auto px-4 pt-3">
          <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold px-4 py-2.5 rounded-xl text-center">
            {copiedMsg}
          </div>
        </div>
      )}

      {/* NAVIGATION TABS */}
      <div className="max-w-6xl mx-auto px-4 pt-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#121722] p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab("arcade")}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === "arcade"
                ? "bg-emerald-500 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "en" ? "15s Reflex Game" : "Juego Reflejos 15s"}
          </button>
          <button
            onClick={() => setActiveTab("higherlower")}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === "higherlower"
                ? "bg-purple-500 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "en" ? "Higher or Lower (Game 2)" : "Mayor o Menor (Juego 2)"}
          </button>
          <button
            onClick={() => setActiveTab("auctions")}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === "auctions"
                ? "bg-amber-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "en" ? "Global Deals & Auctions" : "Ofertas Globales y Subastas"}
          </button>
          <button
            onClick={() => setActiveTab("calculators")}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === "calculators"
                ? "bg-cyan-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "en" ? "Property & Stock ROI Tools" : "Calculadoras ROI"}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* TAB 1: REFLEX GAME */}
        {activeTab === "arcade" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#121722] border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {lang === "en"
                      ? "15-Second Market Reflex Challenge"
                      : "Desafío de Reflejos de Mercado (15s)"}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {lang === "en"
                      ? "Tap green profit gems (+10) and avoid red rug traps (-15)!"
                      : "¡Toca las gemas verdes (+10) y evita las trampas rojas (-15)!"}
                  </p>
                </div>
                <div className="flex gap-4 text-right">
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase">Time</div>
                    <div className="text-xl font-black text-amber-400">{timeLeft}s</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase">Score</div>
                    <div className="text-xl font-black text-emerald-400">{score}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase">Best</div>
                    <div className="text-xl font-black text-cyan-400">{highScore}</div>
                  </div>
                </div>
              </div>

              <div className="relative h-72 sm:h-80 bg-[#090C12] rounded-xl border border-slate-800 overflow-hidden select-none">
                {!playing ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <p className="text-sm text-slate-300 mb-4 max-w-md">
                      {score > 0
                        ? lang === "en"
                          ? `Round Finished! You scored ${score} points. Challenge a friend or claim your rewards below.`
                          : `¡Ronda terminada! Lograste ${score} puntos. Reta a un amigo o reclama tus bonos.`
                        : lang === "en"
                        ? "Test your trading reaction speed in 15 seconds. Free to play, no login required."
                        : "Pon a prueba tu velocidad de reacción en 15 segundos. Gratis y sin registro."}
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <button
                        onClick={startGame}
                        className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/20 transition"
                      >
                        {score > 0
                          ? lang === "en"
                            ? "Play Again"
                            : "Jugar de Nuevo"
                          : lang === "en"
                          ? "Start 15s Round"
                          : "Iniciar Ronda de 15s"}
                      </button>
                      {score > 0 && (
                        <button
                          onClick={() =>
                            shareChallenge(
                              `I just scored ${score} pts in the 15s Market Reflex Challenge! Can you beat my speed?`
                            )
                          }
                          className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition"
                        >
                          {lang === "en" ? "Challenge a Friend" : "Retar a un Amigo"}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleTargetClick}
                    style={{ top: `${targetPos.top}%`, left: `${targetPos.left}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full font-black text-xs shadow-lg transition-transform active:scale-90 flex items-center justify-center cursor-pointer ${
                      targetType === "gem"
                        ? "bg-emerald-400 text-slate-950 ring-4 ring-emerald-400/30"
                        : "bg-rose-500 text-white ring-4 ring-rose-500/30"
                    }`}
                  >
                    {targetType === "gem" ? "+10" : "-15"}
                  </button>
                )}
              </div>
            </div>

            {/* SIDEBAR: DIRECT MONETIZATION HUB */}
            <div className="bg-[#121722] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md bg-amber-400/10 text-amber-400 text-[11px] font-bold uppercase mb-2">
                  {lang === "en" ? "Verified Partner Hub" : "Centro de Socios Verificados"}
                </span>
                <h3 className="text-base font-bold text-white mb-2">
                  {lang === "en"
                    ? "Today's Top Deals & Rewards"
                    : "Mejores Ofertas y Recompensas de Hoy"}
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  {lang === "en"
                    ? "Shop daily Amazon discounts or claim verified crypto sign-up bonuses:"
                    : "Aprovecha descuentos diarios de Amazon o reclama bonos cripto verificados:"}
                </p>

                <div className="space-y-2.5">
                  <a
                    href={AMAZON_DAILY_DEALS_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 rounded-xl bg-amber-400/15 border border-amber-400/40 hover:border-amber-300 transition"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-amber-300">Amazon Today&apos;s Deals</span>
                      <span className="text-xs font-bold text-white">Up to 45% OFF →</span>
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1">
                      Tech, hardware wallets, monitors &amp; daily lightning deals
                    </p>
                  </a>

                  <a
                    href={OKX_REF_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 rounded-xl bg-[#090C12] border border-slate-800 hover:border-emerald-500/50 transition"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-white">OKX Mystery Box</span>
                      <span className="text-xs font-bold text-emerald-400">Code: HGME4SXC →</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      New user mystery box &amp; trading fee rebates
                    </p>
                  </a>

                  <a
                    href={BYBIT_REF_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 rounded-xl bg-[#090C12] border border-slate-800 hover:border-amber-500/50 transition"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-white">Bybit Welcome Rewards</span>
                      <span className="text-xs font-bold text-amber-400">Ref: VWDJQRD →</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Deposit &amp; trade bonus pool for new accounts
                    </p>
                  </a>

                  <a
                    href={BINANCE_REF_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 rounded-xl bg-[#090C12] border border-slate-800 hover:border-yellow-500/50 transition"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-white">Binance USDC Referral</span>
                      <span className="text-xs font-bold text-yellow-400">Claim USDC →</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Refer2Earn USDC reward campaign
                    </p>
                  </a>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500">
                As an Amazon Associate, we earn from qualifying purchases.
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HIGHER OR LOWER */}
        {activeTab === "higherlower" && (
          <div className="bg-[#121722] border border-slate-800 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">
                  {lang === "en"
                    ? "Higher or Lower: Real-World Asset Price Challenge"
                    : "Mayor o Menor: Desafío de Precios Reales"}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === "en"
                    ? "Guess if the next asset, antique, or tech item costs MORE or LESS!"
                    : "¡Adivina si el siguiente activo, antigüedad o tecnología cuesta MÁS o MENOS!"}
                </p>
              </div>
              <div className="flex gap-4">
                <div className="bg-[#090C12] px-4 py-2 rounded-xl border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400 uppercase">Streak</div>
                  <div className="text-lg font-black text-purple-400">{streak}</div>
                </div>
                <div className="bg-[#090C12] px-4 py-2 rounded-xl border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400 uppercase">Best</div>
                  <div className="text-lg font-black text-emerald-400">{bestStreak}</div>
                </div>
              </div>
            </div>

            {!hlGameOver ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#090C12] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase text-cyan-400">
                      {PRICE_ITEMS[currentIdx].category}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-2">
                      {lang === "en"
                        ? PRICE_ITEMS[currentIdx].nameEn
                        : PRICE_ITEMS[currentIdx].nameEs}
                    </h3>
                  </div>
                  <div className="mt-6">
                    <div className="text-xs text-slate-400 uppercase">Market Value</div>
                    <div className="text-3xl font-black text-emerald-400 mt-1">
                      ${PRICE_ITEMS[currentIdx].price.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="bg-[#090C12] border border-purple-500/40 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase text-purple-400">
                      {PRICE_ITEMS[nextIdx].category}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-2">
                      {lang === "en"
                        ? PRICE_ITEMS[nextIdx].nameEn
                        : PRICE_ITEMS[nextIdx].nameEs}
                    </h3>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="text-xs text-slate-400">
                      {lang === "en"
                        ? `Is its value HIGHER or LOWER than $${PRICE_ITEMS[currentIdx].price.toLocaleString()}?`
                        : `¿Su valor es MAYOR o MENOR que $${PRICE_ITEMS[currentIdx].price.toLocaleString()}?`}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => handleHigherLowerGuess("higher")}
                        className="py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition"
                      >
                        ▲ {lang === "en" ? "HIGHER" : "MAYOR"}
                      </button>
                      <button
                        onClick={() => handleHigherLowerGuess("lower")}
                        className="py-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-sm transition"
                      >
                        ▼ {lang === "en" ? "LOWER" : "MENOR"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[#090C12] border border-slate-800 rounded-2xl p-8 text-center">
                <div className="text-sm font-bold text-rose-400 uppercase mb-1">
                  {lang === "en" ? "Wrong Guess!" : "¡Fallaste!"}
                </div>
                <h3 className="text-2xl font-black text-white mb-2">
                  {lang === "en"
                    ? `Final Price Streak: ${streak}`
                    : `Racha Final: ${streak}`}
                </h3>
                <p className="text-sm text-slate-400 mb-6">
                  {lang === "en" ? PRICE_ITEMS[nextIdx].nameEn : PRICE_ITEMS[nextIdx].nameEs}{" "}
                  costs{" "}
                  <span className="text-emerald-400 font-bold">
                    ${PRICE_ITEMS[nextIdx].price.toLocaleString()}
                  </span>
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={restartHigherLower}
                    className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-sm transition"
                  >
                    {lang === "en" ? "Play Again" : "Jugar de Nuevo"}
                  </button>
                  <button
                    onClick={() =>
                      shareChallenge(
                        `I got a ${streak}-item streak in the Asset Price Higher/Lower Game! Beat my score:`
                      )
                    }
                    className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition"
                  >
                    {lang === "en" ? "Challenge a Friend" : "Retar a un Amigo"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: GLOBAL DEALS & AUCTIONS */}
        {activeTab === "auctions" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#121722] border border-slate-800 rounded-2xl p-4">
              <div>
                <h2 className="text-base font-bold text-white">
                  {lang === "en"
                    ? "Global Deals, Tech Discounts & Auction Radar"
                    : "Ofertas Globales, Descuentos Tech y Radar de Subastas"}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === "en"
                    ? "Curated Amazon price drops, eBay auctions, Catawiki collectibles & property lots"
                    : "Ofertas de Amazon, subastas de eBay, coleccionables Catawiki y propiedades"}
                </p>
              </div>
              <div className="flex gap-2 flex-wrap">
                {["All", "Amazon Deals", "eBay Auctions", "Catawiki", "Real Estate"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setLotFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      lotFilter === cat
                        ? "bg-amber-400 text-slate-950"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLots.map((lot) => {
                const discount = Math.round(
                  ((lot.estMarketValue - lot.currentPrice) / lot.estMarketValue) * 100
                );
                return (
                  <div
                    key={lot.id}
                    className="bg-[#121722] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          {lot.category} • {lot.platform}
                        </span>
                        <span className="text-xs font-bold text-amber-400">{lot.badgeText}</span>
                      </div>
                      <h3 className="text-base font-bold text-white mb-3">
                        {lang === "en" ? lot.titleEn : lot.titleEs}
                      </h3>
                    </div>

                    <div>
                      <div className="grid grid-cols-3 gap-2 bg-[#090C12] p-3 rounded-xl border border-slate-800 mb-3">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase">Current</div>
                          <div className="text-sm font-black text-white">
                            ${lot.currentPrice.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase">Est. Value</div>
                          <div className="text-sm font-bold text-slate-300">
                            ${lot.estMarketValue.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase">Savings</div>
                          <div className="text-sm font-black text-emerald-400">-{discount}%</div>
                        </div>
                      </div>

                      <a
                        href={lot.affiliateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block w-full text-center py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition"
                      >
                        {lang === "en" ? "Check Deal / Lot on Partner Site ↗" : "Ver Oferta en Sitio Socio ↗"}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: PROPERTY & STOCK ROI CALCULATORS */}
        {activeTab === "calculators" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#121722] border border-slate-800 rounded-2xl p-5">
              <h3 className="text-base font-bold text-white mb-1">
                {lang === "en"
                  ? "Real Estate & Auction Lot ROI Calculator"
                  : "Calculadora ROI Inmobiliario y Subastas"}
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                {lang === "en"
                  ? "Calculate net annual rental yield and payback years before bidding."
                  : "Calcula el rendimiento neto anual y los años de recuperación."}
              </p>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    Purchase / Auction Price ($): <span className="font-bold text-white">${propertyPrice.toLocaleString()}</span>
                  </label>
                  <input
                    type="range"
                    min={15000}
                    max={250000}
                    step={2500}
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    Expected Monthly Rent ($): <span className="font-bold text-white">${monthlyRent}</span>
                  </label>
                  <input
                    type="range"
                    min={150}
                    max={3000}
                    step={50}
                    value={monthlyRent}
                    onChange={(e) => setMonthlyRent(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    Annual Tax &amp; Maintenance ($): <span className="font-bold text-white">${annualExpenses}</span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={5000}
                    step={100}
                    value={annualExpenses}
                    onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-[#090C12] p-4 rounded-xl border border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Net / Year</div>
                  <div className="text-base font-black text-emerald-400">
                    ${netAnnualIncome.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Annual Yield</div>
                  <div className="text-base font-black text-cyan-400">{annualYieldPercent}%</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Payback</div>
                  <div className="text-base font-black text-amber-400">{paybackYears} yrs</div>
                </div>
              </div>
            </div>

            <div className="bg-[#121722] border border-slate-800 rounded-2xl p-5">
              <h3 className="text-base font-bold text-white mb-1">
                {lang === "en"
                  ? "Compound Yield & Dividend Growth Simulator"
                  : "Simulador de Interés Compuesto y Dividendos"}
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                {lang === "en"
                  ? "Project long-term portfolio growth with reinvested yields."
                  : "Proyecta el crecimiento a largo plazo reinvirtiendo ganancias."}
              </p>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    Initial Capital ($): <span className="font-bold text-white">${stockInvest.toLocaleString()}</span>
                  </label>
                  <input
                    type="range"
                    min={500}
                    max={50000}
                    step={500}
                    value={stockInvest}
                    onChange={(e) => setStockInvest(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    Annual Return / Yield (%): <span className="font-bold text-white">{dividendYield}%</span>
                  </label>
                  <input
                    type="range"
                    min={2}
                    max={25}
                    step={0.5}
                    value={dividendYield}
                    onChange={(e) => setDividendYield(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    Time Horizon (Years): <span className="font-bold text-white">{yearsHold} yrs</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={yearsHold}
                    onChange={(e) => setYearsHold(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-[#090C12] p-4 rounded-xl border border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Projected Total</div>
                  <div className="text-lg font-black text-emerald-400">
                    ${Number(projectedValue).toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Net Profit</div>
                  <div className="text-lg font-black text-cyan-400">
                    +${Number(totalProfit).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
