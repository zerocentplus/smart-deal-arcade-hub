import React, { useState, useEffect } from "react";
import {
  DEAL_CATEGORIES,
  MACRO_OPEN_DATA,
  PRICE_GUESS_ASSETS,
} from "./data";

export function App() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // --- GAME 1: MARKET REFLEX (15-SECOND SPEED GAME) ---
  const [reflexRunning, setReflexRunning] = useState(false);
  const [reflexTime, setReflexTime] = useState(15);
  const [reflexScore, setReflexScore] = useState(0);
  const [targetPos, setTargetPos] = useState({ top: 45, left: 45 });
  const [targetType, setTargetType] = useState<"BUY" | "RUG">("BUY");

  useEffect(() => {
    if (!reflexRunning) return;
    if (reflexTime <= 0) {
      setReflexRunning(false);
      return;
    }
    const timer = setInterval(() => {
      setReflexTime((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [reflexRunning, reflexTime]);

  const spawnTarget = () => {
    setTargetPos({
      top: Math.floor(Math.random() * 68) + 12,
      left: Math.floor(Math.random() * 72) + 10,
    });
    setTargetType(Math.random() > 0.25 ? "BUY" : "RUG");
  };

  const startReflexGame = () => {
    setReflexScore(0);
    setReflexTime(15);
    setReflexRunning(true);
    spawnTarget();
  };

  const hitTarget = () => {
    if (!reflexRunning) return;
    if (targetType === "BUY") {
      setReflexScore((s) => s + 10);
    } else {
      setReflexScore((s) => Math.max(0, s - 15));
    }
    spawnTarget();
  };

  // --- GAME 2: HIGHER OR LOWER ---
  const [pairIdx, setPairIdx] = useState(0);
  const [hlStreak, setHlStreak] = useState(0);
  const [hlFeedback, setHlFeedback] = useState<string | null>(null);

  const currentAsset = PRICE_GUESS_ASSETS[pairIdx % PRICE_GUESS_ASSETS.length];
  const nextAsset =
    PRICE_GUESS_ASSETS[(pairIdx + 1) % PRICE_GUESS_ASSETS.length];

  const handleHigherLower = (guess: "higher" | "lower") => {
    const isHigher = nextAsset.price >= currentAsset.price;
    const correct =
      (guess === "higher" && isHigher) || (guess === "lower" && !isHigher);
    if (correct) {
      setHlStreak((s) => s + 1);
      setHlFeedback(`Correct! ${nextAsset.name} is ${nextAsset.display}`);
    } else {
      setHlStreak(0);
      setHlFeedback(`Missed! ${nextAsset.name} is ${nextAsset.display}`);
    }
    setPairIdx((i) => i + 1);
  };

  // --- ROI & MORTGAGE / REAL ESTATE CALCULATORS ---
  const [calcMode, setCalcMode] = useState<"realestate" | "mortgage" | "dividend">("realestate");
  const [propertyPrice, setPropertyPrice] = useState(85000);
  const [monthlyRent, setMonthlyRent] = useState(750);
  const [annualExpenses, setAnnualExpenses] = useState(1200);

  const [loanAmount, setLoanAmount] = useState(60000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanYears, setLoanYears] = useState(15);

  const [portfolioCapital, setPortfolioCapital] = useState(25000);
  const [dividendYield, setDividendYield] = useState(5.2);
  const [yearsHold, setYearsHold] = useState(10);

  // Real Estate ROI math
  const netAnnualRent = monthlyRent * 12 - annualExpenses;
  const netRoiPercent =
    propertyPrice > 0 ? ((netAnnualRent / propertyPrice) * 100).toFixed(2) : "0";
  const paybackYears =
    netAnnualRent > 0 ? (propertyPrice / netAnnualRent).toFixed(1) : "∞";

  // Mortgage math
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = loanYears * 12;
  const monthlyMortgage =
    monthlyRate > 0
      ? (loanAmount * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -totalMonths))
      : loanAmount / Math.max(1, totalMonths);

  // Dividend Compound math
  const futureDividendValue =
    portfolioCapital * Math.pow(1 + dividendYield / 100, yearsHold);
  const annualPassiveIncome = futureDividendValue * (dividendYield / 100);

  // --- LEAD GENERATION FORM ---
  const [leadName, setLeadName] = useState("");
  const [leadContact, setLeadContact] = useState("");
  const [leadBudget, setLeadBudget] = useState("$50k – $150k");
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const visibleCategories =
    activeTab === "all"
      ? DEAL_CATEGORIES
      : DEAL_CATEGORIES.filter((c) => c.id === activeTab);

  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 font-sans selection:bg-lime-400 selection:text-zinc-950">
      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090A0F]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-lime-400 text-zinc-950 font-black flex items-center justify-center text-lg">
              SD
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white">
                Smart Deal &amp; Financial Arcade Hub
              </h1>
              <p className="text-xs text-zinc-400">
                ROI Calculators • Macro Open Data • Verified Affiliate Pools &amp; Deal Radar
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-1.5 text-xs font-medium">
            {[
              { id: "all", label: "All Deals" },
              { id: "crypto", label: "Crypto Rebates" },
              { id: "brokers", label: "Stock Brokers" },
              { id: "radar", label: "Deal Radar" },
              { id: "security_saas", label: "VPN & SaaS" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === tab.id
                    ? "bg-lime-400 text-zinc-950 font-bold"
                    : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* ADSENSE LEADERBOARD SLOT */}
        <div className="w-full rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 py-3 px-4 text-center text-[11px] text-zinc-500">
          SPONSORED / GOOGLE ADSENSE DISPLAY SLOT (728×90 RESPONSIVE)
        </div>

        {/* SECTION 1: RETENTION MINI-GAMES */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-lime-400">
                INTERACTIVE RETENTION ARCADE
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Test Your Market Reflex &amp; Asset Valuation
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* GAME 1: MARKET REFLEX */}
            <div className="rounded-2xl border border-zinc-800 bg-[#11131A] p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-white text-base">
                    1. Market Reflex (15s Speed Drill)
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Click green <span className="text-lime-400 font-semibold">+BUY</span> signals (+10), avoid red <span className="text-rose-400 font-semibold">RUG</span> traps (-15).
                  </p>
                </div>
                <div className="flex gap-3 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-amber-300">
                    Time: {reflexTime}s
                  </span>
                  <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-lime-400 font-bold">
                    Score: {reflexScore}
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-xl bg-[#090A0F] border border-zinc-800/90 overflow-hidden flex items-center justify-center">
                {!reflexRunning ? (
                  <div className="text-center space-y-2">
                    {reflexTime === 0 && (
                      <p className="text-sm font-mono text-lime-400 font-bold">
                        Final Score: {reflexScore} pts
                      </p>
                    )}
                    <button
                      onClick={startReflexGame}
                      className="px-5 py-2.5 rounded-xl bg-lime-400 text-zinc-950 font-bold text-xs hover:bg-lime-300 transition cursor-pointer"
                    >
                      {reflexTime === 0 ? "Play Again (15s)" : "Start 15s Reflex Run"}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={hitTarget}
                    style={{
                      top: `${targetPos.top}%`,
                      left: `${targetPos.left}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-3.5 py-2 rounded-lg font-mono text-xs font-black shadow-lg transition-transform active:scale-90 cursor-pointer ${
                      targetType === "BUY"
                        ? "bg-lime-400 text-zinc-950"
                        : "bg-rose-500 text-white"
                    }`}
                  >
                    {targetType === "BUY" ? "+BUY DIP" : "RUG TRAP!"}
                  </button>
                )}
              </div>
            </div>

            {/* GAME 2: HIGHER OR LOWER */}
            <div className="rounded-2xl border border-zinc-800 bg-[#11131A] p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-white text-base">
                    2. Higher or Lower — Global Asset Prices
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Predict whether the next benchmark asset has a higher or lower unit value.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs font-mono text-lime-400 font-bold">
                  Streak: {hlStreak}
                </span>
              </div>

              <div className="rounded-xl bg-[#090A0F] border border-zinc-800/90 p-4 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                    <div className="text-[11px] text-zinc-400">Current Asset</div>
                    <div className="font-bold text-white text-sm mt-0.5">
                      {currentAsset.name}
                    </div>
                    <div className="text-lime-400 font-mono font-bold text-base mt-1">
                      {currentAsset.display}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                    <div className="text-[11px] text-zinc-400">Next Challenger</div>
                    <div className="font-bold text-white text-sm mt-0.5">
                      {nextAsset.name}
                    </div>
                    <div className="text-zinc-500 font-mono font-bold text-base mt-1">
                      ???
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleHigherLower("higher")}
                    className="flex-1 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs hover:bg-emerald-500/30 transition cursor-pointer"
                  >
                    ▲ Higher
                  </button>
                  <button
                    onClick={() => handleHigherLower("lower")}
                    className="flex-1 py-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 font-bold text-xs hover:bg-rose-500/30 transition cursor-pointer"
                  >
                    ▼ Lower
                  </button>
                </div>

                {hlFeedback && (
                  <p className="text-center text-xs font-mono text-zinc-300">
                    {hlFeedback}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FINANCIAL & REAL ESTATE ROI CALCULATORS + LEAD GEN */}
        <section className="space-y-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-lime-400">
              INVESTMENT &amp; YIELD ENGINE
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Real Estate ROI, Mortgage &amp; Dividend Calculators
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* CALCULATOR PANEL */}
            <div className="lg:col-span-2 rounded-2xl border border-zinc-800 bg-[#11131A] p-6 space-y-5">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "realestate", label: "Real Estate Rental ROI" },
                  { id: "mortgage", label: "Mortgage Payment" },
                  { id: "dividend", label: "Dividend Compounding" },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setCalcMode(m.id as any)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      calcMode === m.id
                        ? "bg-lime-400 text-zinc-950"
                        : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {calcMode === "realestate" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Property Price ($)</span>
                    <input
                      type="number"
                      value={propertyPrice}
                      onChange={(e) => setPropertyPrice(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Monthly Rent ($)</span>
                    <input
                      type="number"
                      value={monthlyRent}
                      onChange={(e) => setMonthlyRent(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Annual Tax/Maint ($)</span>
                    <input
                      type="number"
                      value={annualExpenses}
                      onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>

                  <div className="sm:col-span-3 grid grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#090A0F] border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Net Annual Income</div>
                      <div className="text-lg font-mono font-bold text-white">
                        ${netAnnualRent.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#090A0F] border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Net Annual ROI</div>
                      <div className="text-lg font-mono font-bold text-lime-400">
                        {netRoiPercent}%
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#090A0F] border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Payback Period</div>
                      <div className="text-lg font-mono font-bold text-amber-300">
                        {paybackYears} yrs
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {calcMode === "mortgage" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Loan Principal ($)</span>
                    <input
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Interest Rate (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Term (Years)</span>
                    <input
                      type="number"
                      value={loanYears}
                      onChange={(e) => setLoanYears(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>

                  <div className="sm:col-span-3 grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#090A0F] border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Monthly Payment</div>
                      <div className="text-lg font-mono font-bold text-lime-400">
                        ${monthlyMortgage.toFixed(2)} / mo
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#090A0F] border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Total Repayment</div>
                      <div className="text-lg font-mono font-bold text-white">
                        ${(monthlyMortgage * totalMonths).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {calcMode === "dividend" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Initial Portfolio ($)</span>
                    <input
                      type="number"
                      value={portfolioCapital}
                      onChange={(e) => setPortfolioCapital(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">Annual Yield (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={dividendYield}
                      onChange={(e) => setDividendYield(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-zinc-400">DRIP Horizon (Years)</span>
                    <input
                      type="number"
                      value={yearsHold}
                      onChange={(e) => setYearsHold(Number(e.target.value))}
                      className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white font-mono"
                    />
                  </label>

                  <div className="sm:col-span-3 grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#090A0F] border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Compounded Value</div>
                      <div className="text-lg font-mono font-bold text-lime-400">
                        ${futureDividendValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#090A0F] border border-zinc-800">
                      <div className="text-[11px] text-zinc-400">Projected Annual Dividend</div>
                      <div className="text-lg font-mono font-bold text-white">
                        ${annualPassiveIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })} / yr
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* REAL ESTATE & DEVELOPER LEAD GENERATION CARD */}
            <div className="rounded-2xl border border-lime-400/30 bg-[#11131A] p-6 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-lime-400/15 text-lime-400 font-bold">
                  VERIFIED DEVELOPER DEALS
                </span>
                <h3 className="text-base font-bold text-white mt-2">
                  Request High-Yield Real Estate Offers
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Receive pre-vetted developer &amp; agency investment units (8%–12% projected net rental yield) in Tbilisi, Batumi &amp; EU hubs.
                </p>
              </div>

              {leadSubmitted ? (
                <div className="p-4 rounded-xl bg-lime-400/10 border border-lime-400/30 text-xs text-lime-300 space-y-1">
                  <div className="font-bold">Request Registered</div>
                  <p>Partner investment desk will send matching property sheets shortly.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (leadContact.trim()) setLeadSubmitted(true);
                  }}
                  className="space-y-2.5 text-xs"
                >
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Email or Telegram (@username)"
                    value={leadContact}
                    onChange={(e) => setLeadContact(e.target.value)}
                    className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white"
                  />
                  <select
                    value={leadBudget}
                    onChange={(e) => setLeadBudget(e.target.value)}
                    className="w-full rounded-lg bg-[#090A0F] border border-zinc-800 px-3 py-2 text-white"
                  >
                    <option value="$50k – $150k">Budget: $50k – $150k</option>
                    <option value="$150k – $350k">Budget: $150k – $350k</option>
                    <option value="$350k+ Commercial">Budget: $350k+ Commercial</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-lime-400 text-zinc-950 font-bold hover:bg-lime-300 transition cursor-pointer"
                  >
                    Get Investment Catalog ↗
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 3: WORLD BANK & IMF GLOBAL OPEN DATA */}
        <section className="space-y-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
              MACROECONOMIC BENCHMARKS
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              World Bank &amp; IMF Open Economic Data
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MACRO_OPEN_DATA.map((macro) => (
              <a
                key={macro.source}
                href={macro.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-zinc-800 bg-[#11131A] p-5 hover:border-sky-400/50 transition block space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-sky-400">{macro.source}</span>
                  <span className="font-mono text-zinc-400">{macro.value} ↗</span>
                </div>
                <div className="font-bold text-white text-sm">{macro.metric}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {macro.note}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 4: AFFILIATE, CPA & DEAL RADAR CATEGORIES */}
        <div className="space-y-12">
          {visibleCategories.map((category) => (
            <section key={category.id} className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {category.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-zinc-800 bg-[#11131A] p-5 flex flex-col justify-between space-y-4 hover:border-zinc-700 transition"
                  >
                    <div className="space-y-2.5">
                      <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-lime-400/10 text-lime-400 border border-lime-400/20">
                        {item.badge}
                      </span>
                      <h3 className="text-base font-bold text-white">
                        {item.name}
                      </h3>
                      <div className="text-xs font-semibold text-amber-300">
                        {item.commission}
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      {item.code && (
                        <button
                          onClick={() => handleCopy(item.id, item.code!)}
                          className="w-full py-1.5 px-3 rounded-lg bg-[#090A0F] border border-zinc-800 text-[11px] font-mono text-zinc-300 hover:border-lime-400/50 flex items-center justify-between cursor-pointer"
                        >
                          <span>Code: {item.code}</span>
                          <span className="text-lime-400 font-bold">
                            {copiedId === item.id ? "COPIED!" : "COPY"}
                          </span>
                        </button>
                      )}

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="block w-full text-center py-2.5 px-4 rounded-xl bg-lime-400 text-zinc-950 font-bold text-xs hover:bg-lime-300 transition"
                      >
                        {item.cta} ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* BOTTOM ADSENSE BANNER SLOT */}
        <div className="w-full rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 py-4 px-4 text-center text-[11px] text-zinc-500">
          GOOGLE ADSENSE IN-FEED / MULTIPLEX AD UNIT SLOT
        </div>
      </main>

      <footer className="border-t border-zinc-800/80 py-6 text-center text-xs text-zinc-500">
        Smart Deal Arcade Hub • Independent Financial Calculators, Macro Data &amp; Verified Partner Pools
      </footer>
    </div>
  );
}

export default App;
