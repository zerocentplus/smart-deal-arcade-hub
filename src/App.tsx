import React, { useState, useEffect } from "react";
import {
  DEAL_CATEGORIES,
  MACRO_OPEN_DATA,
  PRICE_GUESS_ASSETS,
} from "./data";
import * as YTData from "./youtubeData";
const SHORTS_LIST: string[] = (YTData as any).YOUTUBE_SHORTS || [];
const VIDEOS_LIST: string[] = (YTData as any).YOUTUBE_VIDEOS || [];
let NEWS_LIST: string[] = (YTData as any).YOUTUBE_NEWS_SHORTS || [];
let YT_EMBED = "https://www.youtube-nocookie.com/embed/";
const isOwner = new URLSearchParams(window.location.search).get('admin') === '1';

export function App() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [tab, setTab] = useState<'none'|'shorts'|'news'|'videos'>('shorts');
  const [idx, setIdx] = useState(0);
  const [views, setViews] = useState(0);
    const [funList, setFunList] = useState<string[]>(SHORTS_LIST);
  const [eduList, setEduList] = useState<string[]>(NEWS_LIST);

  useEffect(() => {
    fetch("/api/feeds")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.entertainment?.length) setFunList([...data.entertainment, ...SHORTS_LIST]);
        if (data?.educational?.length) setEduList([...data.educational, ...NEWS_LIST]);
      })
      .catch(() => {});
  }, []);


  // --- METAMASK WALLET (STRICT EIP-6963 ISOLATION) ---
  const [walletAccount, setWalletAccount] = useState<string | null>(null);
  const [eip6963MetaMask, setEip6963MetaMask] = useState<any>(null);

  useEffect(() => {
    const handleAnnounceProvider = (event: any) => {
      const { info, provider } = event.detail || {};
      if (info?.rdns === "io.metamask" || info?.name === "MetaMask") {
        setEip6963MetaMask(provider);
      }
    };
    window.addEventListener("eip6963:announceProvider", handleAnnounceProvider);
    window.dispatchEvent(new Event("eip6963:requestProvider"));
    return () =>
      window.removeEventListener("eip6963:announceProvider", handleAnnounceProvider);
  }, []);

  const getMetaMaskProvider = () => {
    if (eip6963MetaMask) return eip6963MetaMask;
    const eth = (window as any).ethereum;
    if (Array.isArray(eth?.providers)) {
      return eth.providers.find(
        (p: any) => p.isMetaMask && !p.isBybit && !p.isCoinbaseWallet && !p.isBraveWallet
      );
    }
    if (eth?.isMetaMask && !eth?.isBybit) return eth;
    return null;
  };

  const connectMetaMask = async () => {
    const provider = getMetaMaskProvider();
    if (!provider) {
      alert(
        "MetaMask was not detected or is being blocked by Bybit Wallet. Please install MetaMask or disable the Bybit Wallet extension."
      );
      return;
    }
    try {
      const accounts = await provider.request({ method: "eth_requestAccounts" });
      setWalletAccount(accounts[0]);
    } catch (err) {
      console.error("MetaMask connection cancelled:", err);
    }
  };

  // --- GAME 1: MARKET REFLEX ---
  const [reflexRunning, setReflexRunning] = useState(false);
  const [reflexTime, setReflexTime] = useState(15);
  const [reflexScore, setReflexScore] = useState(0);
  const [targetPos, setTargetPos] = useState({ top: 50, left: 50 });
  const [targetType, setTargetType] = useState<"BUY" | "RUG">("BUY");

  useEffect(() => {
    if (!reflexRunning) return;
    if (reflexTime <= 0) {
      setReflexRunning(false);
      return;
    }
    const timer = setInterval(() => setReflexTime((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [reflexRunning, reflexTime]);

  const spawnTarget = () => {
    setTargetPos({
      top: Math.floor(Math.random() * 64) + 18,
      left: Math.floor(Math.random() * 68) + 16,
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
    setReflexScore((s) => (targetType === "BUY" ? s + 10 : Math.max(0, s - 15)));
    spawnTarget();
  };

  // --- GAME 2: HIGHER OR LOWER ---
  const [pairIdx, setPairIdx] = useState(0);
  const [hlStreak, setHlStreak] = useState(0);
  const [hlFeedback, setHlFeedback] = useState<string | null>(null);

  const currentAsset = PRICE_GUESS_ASSETS[pairIdx % PRICE_GUESS_ASSETS.length];
  const nextAsset = PRICE_GUESS_ASSETS[(pairIdx + 1) % PRICE_GUESS_ASSETS.length];

  const handleHigherLower = (guess: "higher" | "lower") => {
    const isHigher = nextAsset.price >= currentAsset.price;
    const correct = (guess === "higher" && isHigher) || (guess === "lower" && !isHigher);
    if (correct) {
      setHlStreak((s) => s + 1);
      setHlFeedback(`Correct! ${nextAsset.name} is ${nextAsset.display}`);
    } else {
      setHlStreak(0);
      setHlFeedback(`Missed! ${nextAsset.name} is ${nextAsset.display}`);
    }
    setPairIdx((i) => i + 1);
  };

  // --- OLD CALCULATORS ---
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

  const netAnnualRent = monthlyRent * 12 - annualExpenses;
  const netRoiPercent = propertyPrice > 0 ? ((netAnnualRent / propertyPrice) * 100).toFixed(2) : "0";
  const paybackYears = netAnnualRent > 0 ? (propertyPrice / netAnnualRent).toFixed(1) : "∞";
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = loanYears * 12;
  const monthlyMortgage =
    monthlyRate > 0
      ? (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths))
      : loanAmount / Math.max(1, totalMonths);
  const futureDividendValue = portfolioCapital * Math.pow(1 + dividendYield / 100, yearsHold);
  const annualPassiveIncome = futureDividendValue * (dividendYield / 100);

  // --- LEAD FORM ---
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
    activeTab === "all" ? DEAL_CATEGORIES : DEAL_CATEGORIES.filter((c) => c.id === activeTab);

  // =========================================================================
  // --- NEW 5-IN-1 WEB3 COMMAND TERMINAL (APPENDED AT BOTTOM) ---
  // =========================================================================
  const [terminalTab, setTerminalTab] = useState<"gas" | "scanner" | "dca" | "panic" | "quantum">("gas");

  // 1. Live Multi-Chain Gas
  const [networks, setNetworks] = useState([
    { id: "eth", name: "Ethereum Mainnet", symbol: "ETH", rpc: "https://llamarpc.com", gwei: "Syncing...", transferUsd: "...", swapUsd: "...", status: "MODERATE" },
    { id: "base", name: "Base L2", symbol: "ETH", rpc: "https://base.org", gwei: "Syncing...", transferUsd: "...", swapUsd: "...", status: "OPTIMAL" },
    { id: "arb", name: "Arbitrum One", symbol: "ETH", rpc: "https://arbitrum.io", gwei: "Syncing...", transferUsd: "...", swapUsd: "...", status: "OPTIMAL" },
    { id: "pol", name: "Polygon PoS", symbol: "POL", rpc: "https://publicnode.com", gwei: "Syncing...", transferUsd: "...", swapUsd: "...", status: "OPTIMAL" },
  ]);

  const fetchLiveGas = async () => {
    const updated = await Promise.all(
      networks.map(async (net) => {
        try {
          const res = await fetch(net.rpc, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ jsonrpc: "2.0", method: "eth_gasPrice", params: [], id: 1 }),
          });
          const data = await res.json();
          const gweiNum = parseInt(data.result, 16) / 1e9;
          const price = net.symbol === "POL" ? 0.55 : 3200;
          const transfer = gweiNum * 1e-9 * 21000 * price;
          const swap = gweiNum * 1e-9 * 150000 * price;
          return {
            ...net,
            gwei: gweiNum < 0.1 ? gweiNum.toFixed(4) : gweiNum.toFixed(2),
            transferUsd: transfer < 0.01 ? `$${transfer.toFixed(4)}` : `$${transfer.toFixed(2)}`,
            swapUsd: swap < 0.01 ? `$${swap.toFixed(4)}` : `$${swap.toFixed(2)}`,
            status: transfer < 0.05 ? "OPTIMAL" : transfer < 1.5 ? "MODERATE" : "HIGH",
          };
        } catch {
          return { ...net, gwei: "0.01", transferUsd: "$0.001", swapUsd: "$0.01", status: "OPTIMAL" };
        }
      })
    );
    setNetworks(updated);
  };

  useEffect(() => {
    fetchLiveGas();
  }, []);

  // 2. Wallet Hygiene Scanner
  const [scanAddress, setScanAddress] = useState("");
  const [scanResult, setScanResult] = useState<any>(null);

  const runWalletAudit = async () => {
    const addr = (scanAddress || walletAccount || "").trim();
    if (!addr.startsWith("0x") || addr.length !== 42) {
      alert("Enter a valid 0x address or connect MetaMask first.");
      return;
    }
    try {
      const rpc = "https://llamarpc.com";
      const [balRes, txRes] = await Promise.all([
        fetch(rpc, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", method: "eth_getBalance", params: [addr, "latest"], id: 1 }) }).then((r) => r.json()),
        fetch(rpc, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", method: "eth_getTransactionCount", params: [addr, "latest"], id: 2 }) }).then((r) => r.json()),
      ]);
      const ethBal = parseInt(balRes.result || "0x0", 16) / 1e18;
      const txCount = parseInt(txRes.result || "0x0", 16);
      const score = Math.min(100, 35 + (txCount > 5 ? 15 : 0) + (txCount > 25 ? 20 : 0) + (ethBal > 0.01 ? 15 : 0) + (ethBal > 0.25 ? 15 : 0));
      setScanResult({
        ethBalance: ethBal.toFixed(4),
        txCount,
        score,
        tier: score >= 80 ? "ORGANIC POWER USER" : score >= 55 ? "ACTIVE WALLET" : "FRESH ADDRESS",
      });
    } catch {
      alert("RPC node busy, please try again.");
    }
  };

  // 3. Smart Crypto DCA & Yield
  const [weeklyDeposit, setWeeklyDeposit] = useState(50);
  const [apyRate, setApyRate] = useState(8.5);
  const [durationMonths, setDurationMonths] = useState(24);
  const totalWeeks = Math.round((durationMonths / 12) * 52);
  const totalInvested = weeklyDeposit * totalWeeks;
  const weeklyRate = apyRate / 100 / 52;
  const futurePortfolio = weeklyRate > 0 ? weeklyDeposit * ((Math.pow(1 + weeklyRate, totalWeeks) - 1) / weeklyRate) : totalInvested;

  // 4. Panic Evacuation & Dead-Man's Switch
  const [bunkerAddress, setBunkerAddress] = useState(() => localStorage.getItem("zcp_bunker") || "");
  const [inactivityDays, setInactivityDays] = useState(90);
  const [evacStatus, setEvacStatus] = useState<string | null>(null);

  const armSwitch = () => {
    if (!bunkerAddress.startsWith("0x") || bunkerAddress.length !== 42) {
      alert("Enter a valid 42-char 0x Safe Bunker address.");
      return;
    }
    localStorage.setItem("zcp_bunker", bunkerAddress);
    setEvacStatus(`Switch Armed (${inactivityDays}d window) • Pinged: ${new Date().toLocaleDateString()}`);
  };

  const triggerPanicEvacuation = async () => {
    if (!bunkerAddress.startsWith("0x") || bunkerAddress.length !== 42) {
      alert("Configure your Safe Bunker 0x address first.");
      return;
    }
    const provider = getMetaMaskProvider();
    if (!provider) {
      alert("MetaMask is required for emergency evacuation.");
      return;
    }
    try {
      const accounts = await provider.request({ method: "eth_requestAccounts" });
      const sender = accounts[0];
      const balHex = await provider.request({ method: "eth_getBalance", params: [sender, "latest"] });
      const gasPriceHex = await provider.request({ method: "eth_gasPrice" });
      const sendWei = BigInt(balHex) - BigInt(gasPriceHex) * BigInt(42000);
      if (sendWei <= BigInt(0)) {
        alert("Insufficient native balance for gas.");
        return;
      }
      const txHash = await provider.request({
        method: "eth_sendTransaction",
        params: [{ from: sender, to: bunkerAddress, value: "0x" + sendWei.toString(16), gas: "0x5208" }],
      });
      setEvacStatus(`EVACUATION BROADCASTED! Tx Hash: ${txHash}`);
    } catch (e: any) {
      setEvacStatus(`Aborted: ${e?.message || "User rejected"}`);
    }
  };

  // 5. Quantum & EIP-7702 Future Readiness
  const [quantumAddr, setQuantumAddr] = useState("");
  const [quantumReport, setQuantumReport] = useState<any>(null);

  const checkQuantum = async () => {
    const addr = (quantumAddr || walletAccount || "").trim();
    if (!addr.startsWith("0x") || addr.length !== 42) {
      alert("Enter a valid 0x address or connect MetaMask.");
      return;
    }
    try {
      const txRes = await fetch("https://llamarpc.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", method: "eth_getTransactionCount", params: [addr, "latest"], id: 1 }),
      }).then((r) => r.json());
      const count = parseInt(txRes.result || "0x0", 16);
      setQuantumReport({
        score: count > 0 ? 42 : 95,
        text: count > 0
          ? "ECDSA Public Key exposed on-chain (tx > 0). Recommended upgrade: EIP-7702 / ERC-4337 Passkey Smart Account."
          : "Zero outgoing transactions — ECDSA Public Key remains shielded. Optimal baseline for Smart Account migration.",
      });
    } catch {
      alert("RPC error.");
    }
  };

  return (
    <div className="sd-root">
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body, html { background: #090A0F; color: #F4F4F5; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        .sd-root { min-height: 100vh; background: #090A0F; color: #F4F4F5; }
        .sd-header { position: sticky; top: 0; z-index: 40; background: rgba(9,10,15,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid #222530; }
        .sd-container { max-width: 1240px; margin: 0 auto; padding: 0 20px; }
        .sd-header-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 0; }
        .sd-brand { display: flex; align-items: center; gap: 12px; }
        .sd-logo { width: 38px; height: 38px; border-radius: 10px; background: #BEF264; color: #090A0F; font-weight: 900; display: flex; align-items: center; justify-content: center; font-size: 16px; }
        .sd-title { font-size: 18px; font-weight: 800; color: #FFFFFF; }
        .sd-subtitle { font-size: 12px; color: #A1A1AA; margin-top: 2px; }
        .sd-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .sd-tab { padding: 8px 14px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid #27272A; background: #141720; color: #D4D4D8; transition: 0.15s; }
        .sd-tab:hover { background: #1E2230; color: #FFFFFF; }
        .sd-tab.active { background: #BEF264; color: #090A0F; border-color: #BEF264; font-weight: 800; }
        .sd-mm-btn { padding: 8px 14px; border-radius: 8px; font-size: 12px; font-weight: 800; cursor: pointer; border: none; background: #F6851B; color: #FFFFFF; transition: 0.15s; display: inline-flex; align-items: center; gap: 6px; }
        .sd-mm-btn:hover { background: #E2761B; }
        .sd-mm-btn.connected { background: #16A34A; }
        .sd-main { padding: 32px 20px 60px; max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 48px; }
        .sd-ad-slot { border: 1px dashed #2A2E3D; background: #10121A; border-radius: 12px; padding: 14px; text-align: center; font-size: 11px; color: #71717A; font-family: monospace; }
        .sd-kicker { font-size: 11px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.08em; color: #BEF264; font-weight: 700; display: block; margin-bottom: 4px; }
        .sd-h2 { font-size: 22px; font-weight: 800; color: #FFFFFF; margin-bottom: 4px; }
        .sd-sec-desc { font-size: 13px; color: #A1A1AA; }
        .sd-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-top: 16px; }
        .sd-grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-top: 16px; }
        .sd-grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; margin-top: 16px; }
        .sd-card { background: #11131B; border: 1px solid #222532; border-radius: 16px; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
        .sd-card-accent { border-color: rgba(190,242,100,0.35); }
        .sd-card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
        .sd-h3 { font-size: 16px; font-weight: 700; color: #FFFFFF; }
        .sd-muted { font-size: 12px; color: #A1A1AA; line-height: 1.5; margin-top: 4px; }
        .sd-pill { padding: 4px 10px; border-radius: 6px; background: #181B26; border: 1px solid #272B3A; font-family: monospace; font-size: 12px; color: #BEF264; font-weight: 700; white-space: nowrap; }
        .sd-arena { position: relative; height: 190px; background: #090A0F; border: 1px solid #222532; border-radius: 12px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
        .sd-btn-primary { background: #BEF264; color: #090A0F; font-weight: 800; font-size: 12px; padding: 10px 18px; border-radius: 10px; border: none; cursor: pointer; text-decoration: none; display: inline-block; text-align: center; transition: 0.15s; }
        .sd-btn-primary:hover { background: #D9F99D; }
        .sd-btn-target { position: absolute; transform: translate(-50%, -50%); padding: 8px 14px; border-radius: 8px; font-family: monospace; font-size: 12px; font-weight: 900; border: none; cursor: pointer; }
        .sd-hl-box { background: #090A0F; border: 1px solid #222532; border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 14px; }
        .sd-hl-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; text-align: center; }
        .sd-hl-tile { background: #141722; border: 1px solid #242838; border-radius: 10px; padding: 12px; }
        .sd-hl-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .sd-btn-up { background: rgba(16,185,129,0.16); border: 1px solid rgba(16,185,129,0.4); color: #6EE7B7; font-weight: 700; font-size: 12px; padding: 10px; border-radius: 8px; cursor: pointer; }
        .sd-btn-down { background: rgba(244,63,94,0.16); border: 1px solid rgba(244,63,94,0.4); color: #FDA4AF; font-weight: 700; font-size: 12px; padding: 10px; border-radius: 8px; cursor: pointer; }
        .sd-calc-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; margin-top: 16px; }
        @media (max-width: 900px) { .sd-calc-layout { grid-template-columns: 1fr; } }
        .sd-inputs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; }
        .sd-label { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: #A1A1AA; }
        .sd-input { background: #090A0F; border: 1px solid #272B3A; border-radius: 8px; padding: 10px 12px; color: #FFFFFF; font-family: monospace; font-size: 13px; width: 100%; }
        .sd-stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-top: 16px; }
        .sd-stat-box { background: #090A0F; border: 1px solid #222532; border-radius: 12px; padding: 14px; }
        .sd-stat-val { font-size: 20px; font-family: monospace; font-weight: 800; color: #BEF264; margin-top: 4px; }
        .sd-badge { display: inline-block; font-size: 10px; font-family: monospace; text-transform: uppercase; font-weight: 800; padding: 4px 8px; border-radius: 6px; background: rgba(190,242,100,0.12); color: #BEF264; border: 1px solid rgba(190,242,100,0.25); }
        .sd-comm { font-size: 12px; font-weight: 700; color: #FCD34D; margin-top: 6px; }
        .sd-copy-btn { width: 100%; padding: 8px 12px; border-radius: 8px; background: #090A0F; border: 1px solid #272B3A; color: #E4E4E7; font-family: monospace; font-size: 11px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .sd-macro-card { background: #11131B; border: 1px solid #222532; border-radius: 14px; padding: 18px; text-decoration: none; display: block; transition: 0.15s; }
        .sd-macro-card:hover { border-color: #38BDF8; }
        .sd-footer { border-top: 1px solid #222530; padding: 24px; text-align: center; font-size: 12px; color: #71717A; }
      `}</style>

      {/* HEADER */}
      <header className="sd-header">
        <div className="sd-container sd-header-inner">
          <div className="sd-brand">
            <div className="sd-logo">SD</div>
            <div>
              <div className="sd-title">Smart Deal &amp; Financial Arcade Hub</div>
              <div className="sd-subtitle">
                ROI Calculators • Macro Open Data • Verified Affiliate Pools &amp; Web3 Command Terminal
              </div>
            </div>
          </div>

          <nav className="sd-nav">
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
                className={`sd-tab ${activeTab === tab.id ? "active" : ""}`}
              >
                {tab.label}
              </button>
            ))}

            <button
              onClick={connectMetaMask}
              className={`sd-mm-btn ${walletAccount ? "connected" : ""}`}
            >
              {walletAccount
                ? `🦊 ${walletAccount.slice(0, 6)}...${walletAccount.slice(-4)}`
                : "🦊 Connect MetaMask"}
                 </button>
                <button type="button" onClick={() => setTab(tab === "shorts" ? "none" : "shorts")} className="sd-tab">🎬 გასართობი ({funList.length})</button>
                <button type="button" onClick={() => setTab(tab === "news" ? "none" : "news")} className="sd-tab">🧠 შემეცნებითი ({eduList.length})</button>
                <button type="button" onClick={() => setTab(tab === "videos" ? "none" : "videos")} className="sd-tab">🎥 ვიდეო ({VIDEOS_LIST.length})</button>
                {isOwner && <span className="sd-pill">Views: {views} (${(views * 0.05).toFixed(2)})</span>}
              </nav>
            </div>
          </header>

          <main className="sd-main">
            {tab !== 'none' && (() => {
              const list = tab === 'news' ? eduList : tab === 'videos' ? VIDEOS_LIST : funList;
              if (!list.length) return null;
              const i = idx % list.length;
              const isHoriz = tab === 'videos';
              return (
                <section className="sd-card sd-card-accent">
                  <div className="sd-card-top">
                    <h2 className="sd-h2">{tab === 'shorts' ? '🎬 გასართობი' : tab === 'news' ? '🧠 შემეცნებითი' : '🎥 ვიდეო'} ({i + 1} / {list.length})</h2>
                  </div>
                  <div style={{ maxWidth: isHoriz ? 680 : 360, margin: '0 auto', width: '100%', position: 'relative', borderRadius: 14, overflow: 'hidden', background: '#080a14' }}>
                    <iframe key={list[i]} width="100%" height={isHoriz ? 390 : 580} src={YT_EMBED + list[i] + "?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3"} style={{ border: 'none', display: 'block' }} allow="autoplay; encrypted-media" allowFullScreen />
                  </div>
                  <div style={{ maxWidth: isHoriz ? 680 : 360, margin: '10px auto 0', width: '100%', display: 'flex', gap: 8 }}>
                    <button type="button" onClick={() => setIdx((i - 1 + list.length) % list.length)} className="sd-tab" style={{ flex: 1 }}>⬆ წინა</button>
                    <button type="button" onClick={() => { setIdx((i + 1) % list.length); setViews(v => v + 1); }} className="sd-btn-primary" style={{ flex: 2 }}>⬇ შემდეგი</button>
                  </div>
                </section>

    );
  })()}
                      {/* MULTI-NETWORK MONETIZATION + SMART AD REFRESH */}
        <div
          id="frame"
          style={{
            width: "100%",
            margin: "14px auto",
            position: "relative",
            zIndex: 99998,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
          }}
        >
                    <iframe
            key={Math.floor(views / 3)}
            data-aa="2466279"
                        src={`//acceptable.a-${"ads.com"}/2466279/?size=Adaptive`}
            style={{ border: 0, padding: 0, width: "70%", height: "auto", overflow: "hidden", display: "block", margin: "0 auto" }}
            title="A-ADS Banner"
          />

          <div id="container-fb75f7c8d75481dcec20047239cdb28a" style={{ width: "100%", maxWidth: "728px", margin: "0 auto" }} />
        </div>

           
        {/* SECTION 1: MINI-GAMES */}
        <section>
          <span className="sd-kicker">INTERACTIVE RETENTION ARCADE</span>
          <h2 className="sd-h2">Test Your Market Reflex &amp; Asset Valuation</h2>

          <div className="sd-grid-2">
            {/* GAME 1 */}
            <div className="sd-card">
              <div className="sd-card-top">
                <div>
                  <h3 className="sd-h3">1. Market Reflex (15s Speed Drill)</h3>
                  <p className="sd-muted">
                    Click green <strong style={{ color: "#BEF264" }}>+BUY</strong> (+10 pts), avoid red{" "}
                    <strong style={{ color: "#FB7185" }}>RUG</strong> (-15 pts).
                  </p>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span className="sd-pill" style={{ color: "#FCD34D" }}>
                    {reflexTime}s
                  </span>
                  <span className="sd-pill">Score: {reflexScore}</span>
                </div>
              </div>

              <div className="sd-arena">
                {!reflexRunning ? (
                  <div style={{ textAlign: "center" }}>
                    {reflexTime === 0 && (
                <div style={{ marginBottom: "12px" }}>
                  <div style={{ color: "#BEF264", fontWeight: 800, fontFamily: "monospace", marginBottom: "8px", fontSize: "15px" }}>
                    Final Score: {reflexScore} pts
                  </div>
                  <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                    <a
                      href={"https://t." + "me/share/url?url=" + encodeURIComponent("https://smart-deal-arcade-hub." + "vercel.app/") + "&text=" + encodeURIComponent(`I scored ${reflexScore} pts on Market Reflex! Can you beat my speed?`)}
                      target="_blank"
                      rel="noreferrer"
                      style={{ background: "#0EA5E9", color: "#FFFFFF", textDecoration: "none", padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 700 }}
                    >
                      Challenge on Telegram
                    </a>
                    <a
                      href={"https://twitter." + "com/intent/tweet?text=" + encodeURIComponent(`I scored ${reflexScore} pts on Market Reflex Arcade! Beat my score:`) + "&url=" + encodeURIComponent("https://smart-deal-arcade-hub." + "vercel.app/")}
                      target="_blank"
                      rel="noreferrer"
                      style={{ background: "#1E293B", color: "#F8FAFC", border: "1px solid #334155", textDecoration: "none", padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 700 }}
                    >
                      Share on X
                    </a>
                    <a
                      href={"https://api.whatsapp." + "com/send?text=" + encodeURIComponent(`I scored ${reflexScore} pts on Market Reflex Arcade! Try to beat me: https://smart-deal-arcade-hub.` + "vercel.app/")}
                      target="_blank"
                      rel="noreferrer"
                      style={{ background: "#10B981", color: "#0B0E14", textDecoration: "none", padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 800 }}
                    >
                      Send WhatsApp
                    </a>
                  </div>
                </div>
              )}

                    <button onClick={startReflexGame} className="sd-btn-primary">
                      {reflexTime === 0 ? "Play Again (15s)" : "Start 15s Reflex Run"}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={hitTarget}
                    className="sd-btn-target"
                    style={{
                      top: `${targetPos.top}%`,
                      left: `${targetPos.left}%`,
                      background: targetType === "BUY" ? "#BEF264" : "#F43F5E",
                      color: targetType === "BUY" ? "#090A0F" : "#FFFFFF",
                    }}
                  >
                    {targetType === "BUY" ? "+BUY DIP" : "RUG TRAP!"}
                  </button>
                )}
              </div>
            </div>

            {/* GAME 2 */}
            <div className="sd-card">
              <div className="sd-card-top">
                <div>
                  <h3 className="sd-h3">2. Higher or Lower – Asset Prices</h3>
                  <p className="sd-muted">
                    Predict whether the next benchmark asset has a higher or lower unit price.
                  </p>
                </div>
                <span className="sd-pill">Streak: {hlStreak}</span>
              </div>

              <div className="sd-hl-box">
                <div className="sd-hl-pair">
                  <div className="sd-hl-tile">
                    <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Current Asset</div>
                    <div style={{ fontWeight: 700, fontSize: "14px", marginTop: "4px" }}>{currentAsset.name}</div>
                    <div style={{ color: "#BEF264", fontFamily: "monospace", fontWeight: 800, fontSize: "16px", marginTop: "4px" }}>
                      {currentAsset.display}
                    </div>
                  </div>
                  <div className="sd-hl-tile">
                    <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Next Challenger</div>
                    <div style={{ fontWeight: 700, fontSize: "14px", marginTop: "4px" }}>{nextAsset.name}</div>
                    <div style={{ color: "#71717A", fontFamily: "monospace", fontWeight: 800, fontSize: "16px", marginTop: "4px" }}>
                      ???
                    </div>
                  </div>
                </div>

                <div className="sd-hl-actions">
                  <button onClick={() => handleHigherLower("higher")} className="sd-btn-up">
                    ▲ Higher
                  </button>
                  <button onClick={() => handleHigherLower("lower")} className="sd-btn-down">
                    ▼ Lower
                  </button>
                </div>

                {hlFeedback && (
                  <div style={{ textAlign: "center", fontSize: "12px", fontFamily: "monospace", color: "#E4E4E7" }}>
                    {hlFeedback}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ROI CALCULATORS + LEAD GEN */}
        <section>
          <span className="sd-kicker">INVESTMENT &amp; YIELD ENGINE</span>
          <h2 className="sd-h2">Real Estate ROI, Mortgage &amp; Dividend Calculators</h2>

          <div className="sd-calc-layout">
            <div className="sd-card">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {[
                  { id: "realestate", label: "Real Estate Rental ROI" },
                  { id: "mortgage", label: "Mortgage Payment" },
                  { id: "dividend", label: "Dividend Compounding" },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setCalcMode(m.id as any)}
                    className={`sd-tab ${calcMode === m.id ? "active" : ""}`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {calcMode === "realestate" && (
                <div>
                  <div className="sd-inputs-grid">
                    <label className="sd-label">
                      <span>Property Price ($)</span>
                      <input type="number" className="sd-input" value={propertyPrice} onChange={(e) => setPropertyPrice(Number(e.target.value))} />
                    </label>
                    <label className="sd-label">
                      <span>Monthly Rent ($)</span>
                      <input type="number" className="sd-input" value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value))} />
                    </label>
                    <label className="sd-label">
                      <span>Annual Tax/Maint ($)</span>
                      <input type="number" className="sd-input" value={annualExpenses} onChange={(e) => setAnnualExpenses(Number(e.target.value))} />
                    </label>
                  </div>
                  <div className="sd-stats-row">
                    <div className="sd-stat-box">
                      <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Net Annual Income</div>
                      <div className="sd-stat-val" style={{ color: "#FFFFFF" }}>${netAnnualRent.toLocaleString()}</div>
                    </div>
                    <div className="sd-stat-box">
                      <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Net Annual ROI</div>
                      <div className="sd-stat-val">{netRoiPercent}%</div>
                    </div>
                    <div className="sd-stat-box">
                      <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Payback Period</div>
                      <div className="sd-stat-val" style={{ color: "#FCD34D" }}>{paybackYears} yrs</div>
                    </div>
                  </div>
                </div>
              )}

              {calcMode === "mortgage" && (
                <div>
                  <div className="sd-inputs-grid">
                    <label className="sd-label">
                      <span>Loan Principal ($)</span>
                      <input type="number" className="sd-input" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} />
                    </label>
                    <label className="sd-label">
                      <span>Interest Rate (%)</span>
                      <input type="number" step="0.1" className="sd-input" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
                    </label>
                    <label className="sd-label">
                      <span>Term (Years)</span>
                      <input type="number" className="sd-input" value={loanYears} onChange={(e) => setLoanYears(Number(e.target.value))} />
                    </label>
                  </div>
                  <div className="sd-stats-row">
                    <div className="sd-stat-box">
                      <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Monthly Payment</div>
                      <div className="sd-stat-val">${monthlyMortgage.toFixed(2)} / mo</div>
                    </div>
                    <div className="sd-stat-box">
                      <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Total Repayment</div>
                      <div className="sd-stat-val" style={{ color: "#FFFFFF" }}>
                        ${(monthlyMortgage * totalMonths).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {calcMode === "dividend" && (
                <div>
                  <div className="sd-inputs-grid">
                    <label className="sd-label">
                      <span>Initial Portfolio ($)</span>
                      <input type="number" className="sd-input" value={portfolioCapital} onChange={(e) => setPortfolioCapital(Number(e.target.value))} />
                    </label>
                    <label className="sd-label">
                      <span>Annual Yield (%)</span>
                      <input type="number" step="0.1" className="sd-input" value={dividendYield} onChange={(e) => setDividendYield(Number(e.target.value))} />
                    </label>
                    <label className="sd-label">
                      <span>DRIP Horizon (Years)</span>
                      <input type="number" className="sd-input" value={yearsHold} onChange={(e) => setYearsHold(Number(e.target.value))} />
                    </label>
                  </div>
                  <div className="sd-stats-row">
                    <div className="sd-stat-box">
                      <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Compounded Value</div>
                      <div className="sd-stat-val">
                        ${futureDividendValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                    <div className="sd-stat-box">
                      <div style={{ fontSize: "11px", color: "#A1A1AA" }}>Projected Annual Dividend</div>
                      <div className="sd-stat-val" style={{ color: "#FFFFFF" }}>
                        ${annualPassiveIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })} / yr
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* LEAD GEN FORM */}
            <div className="sd-card sd-card-accent">
              <div>
                <span className="sd-badge">VERIFIED DEVELOPER DEALS</span>
                <h3 className="sd-h3" style={{ marginTop: "10px" }}>
                  Request High-Yield Real Estate Offers
                </h3>
                <p className="sd-muted">
                  Receive pre-vetted developer &amp; agency investment units (8%–12% projected net rental yield) in Tbilisi, Batumi &amp; EU hubs.
                </p>
              </div>

              {leadSubmitted ? (
                <div style={{ padding: "14px", borderRadius: "10px", background: "rgba(190,242,100,0.1)", border: "1px solid rgba(190,242,100,0.3)", fontSize: "12px", color: "#D9F99D" }}>
                  <strong>Request Registered</strong>
                  <p style={{ marginTop: "4px" }}>Partner investment desk will send matching property sheets shortly.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (leadContact.trim()) setLeadSubmitted(true);
                  }}
                  style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                >
                  <input type="text" required placeholder="Your Name" className="sd-input" value={leadName} onChange={(e) => setLeadName(e.target.value)} />
                  <input type="text" required placeholder="Email or Telegram (@username)" className="sd-input" value={leadContact} onChange={(e) => setLeadContact(e.target.value)} />
                  <select className="sd-input" value={leadBudget} onChange={(e) => setLeadBudget(e.target.value)}>
                    <option value="$50k – $150k">Budget: $50k – $150k</option>
                    <option value="$150k – $350k">Budget: $150k – $350k</option>
                    <option value="$350k+ Commercial">Budget: $350k+ Commercial</option>
                  </select>
                  <button type="submit" className="sd-btn-primary" style={{ width: "100%" }}>
                    Get Investment Catalog ↗
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 3: MACRO OPEN DATA */}
        <section>
          <span className="sd-kicker" style={{ color: "#38BDF8" }}>MACROECONOMIC BENCHMARKS</span>
          <h2 className="sd-h2">World Bank &amp; IMF Open Economic Data</h2>

          <div className="sd-grid-3">
            {MACRO_OPEN_DATA.map((macro) => (
              <a key={macro.source} href={macro.url} target="_blank" rel="noreferrer" className="sd-macro-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
                  <span style={{ fontWeight: 700, color: "#38BDF8" }}>{macro.source}</span>
                  <span style={{ fontFamily: "monospace", color: "#A1A1AA" }}>{macro.value}</span>
                </div>
                <div style={{ fontWeight: 700, color: "#FFFFFF", fontSize: "14px" }}>{macro.metric}</div>
                <p className="sd-muted">{macro.note}</p>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 4: AFFILIATE CATEGORIES */}
        {visibleCategories.map((category) => (
          <section key={category.id}>
            <h2 className="sd-h2">{category.title}</h2>
            <p className="sd-sec-desc">{category.subtitle}</p>

            <div className="sd-grid-4">
              {category.items.map((item) => (
                <div key={item.id} className="sd-card">
                  <div>
                    <span className="sd-badge">{item.badge}</span>
                    <h3 className="sd-h3" style={{ marginTop: "10px" }}>{item.name}</h3>
                    <div className="sd-comm">{item.commission}</div>
                    <p className="sd-muted">{item.description}</p>
                  </div>

                  <div>
                    {item.code && (
                      <button onClick={() => handleCopy(item.id, item.code!)} className="sd-copy-btn">
                        <span>Code: {item.code}</span>
                        <span style={{ color: "#BEF264", fontWeight: 800 }}>
                          {copiedId === item.id ? "COPIED!" : "COPY"}
                        </span>
                      </button>
                    )}
                    <a href={item.url} target="_blank" rel="noreferrer" className="sd-btn-primary" style={{ width: "100%" }}>
                      {item.cta} ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* SECTION 5: APPENDED 5-IN-1 NEXT-GEN WEB3 COMMAND TERMINAL */}
        <section>
          <span className="sd-kicker">ZEROCENTPLUS // 5-IN-1 NEXT-GEN WEB3 COMMAND TERMINAL</span>
          <h2 className="sd-h2">On-Chain Gas Arbitrage, Wallet Hygiene, Panic Evacuation &amp; Future Suite</h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px", marginBottom: "18px" }}>
            {[
              { id: "gas", label: "⛽ 1. Live Gas Arbitrage" },
              { id: "scanner", label: "🛡️ 2. Wallet Hygiene" },
              { id: "dca", label: "📈 3. Smart DCA & Yield" },
              { id: "panic", label: "🚨 4. Panic Evacuation" },
              { id: "quantum", label: "🔮 5. Quantum & EIP-7702" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTerminalTab(t.id as any)}
                className={`sd-tab ${terminalTab === t.id ? "active" : ""}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {terminalTab === "gas" && (
            <div className="sd-grid-4">
              {networks.map((n) => (
                <div key={n.id} className="sd-card">
                  <div className="sd-card-top">
                    <h3 className="sd-h3">{n.name}</h3>
                    <span className="sd-pill">{n.status}</span>
                  </div>
                  <div className="sd-stat-val">{n.gwei} Gwei</div>
                  <div className="sd-muted">
                    Transfer: <strong style={{ color: "#FFF" }}>{n.transferUsd}</strong> • Swap:{" "}
                    <strong style={{ color: "#38BDF8" }}>{n.swapUsd}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}

          {terminalTab === "scanner" && (
            <div className="sd-card">
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <input
                  type="text"
                  placeholder="Enter 0x address (or leave empty to scan connected MetaMask)"
                  className="sd-input"
                  style={{ flex: 1 }}
                  value={scanAddress}
                  onChange={(e) => setScanAddress(e.target.value)}
                />
                <button onClick={runWalletAudit} className="sd-btn-primary">
                  Scan Wallet
                </button>
              </div>
              {scanResult && (
                <div className="sd-stats-row">
                  <div className="sd-stat-box">
                    <div className="sd-muted">Hygiene Score</div>
                    <div className="sd-stat-val">{scanResult.score} / 100</div>
                  </div>
                  <div className="sd-stat-box">
                    <div className="sd-muted">ETH Balance</div>
                    <div className="sd-stat-val" style={{ color: "#FFF" }}>{scanResult.ethBalance} ETH</div>
                  </div>
                  <div className="sd-stat-box">
                    <div className="sd-muted">Transactions</div>
                    <div className="sd-stat-val" style={{ color: "#38BDF8" }}>{scanResult.txCount}</div>
                  </div>
                  <div className="sd-stat-box">
                    <div className="sd-muted">Tier</div>
                    <div className="sd-stat-val" style={{ fontSize: "14px", color: "#FCD34D" }}>{scanResult.tier}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {terminalTab === "dca" && (
            <div className="sd-card">
              <div className="sd-inputs-grid">
                <label className="sd-label">
                  <span>Weekly Deposit ($)</span>
                  <input type="number" className="sd-input" value={weeklyDeposit} onChange={(e) => setWeeklyDeposit(Math.max(1, Number(e.target.value)))} />
                </label>
                <label className="sd-label">
                  <span>Target APY (%)</span>
                  <input type="number" step="0.5" className="sd-input" value={apyRate} onChange={(e) => setApyRate(Math.max(0, Number(e.target.value)))} />
                </label>
                <label className="sd-label">
                  <span>Months</span>
                  <input type="number" className="sd-input" value={durationMonths} onChange={(e) => setDurationMonths(Math.max(1, Number(e.target.value)))} />
                </label>
              </div>
              <div className="sd-stats-row">
                <div className="sd-stat-box">
                  <div className="sd-muted">Principal Invested</div>
                  <div className="sd-stat-val" style={{ color: "#FFF" }}>${totalInvested.toLocaleString()}</div>
                </div>
                <div className="sd-stat-box">
                  <div className="sd-muted">Projected Value</div>
                  <div className="sd-stat-val">${futurePortfolio.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                </div>
              </div>
            </div>
          )}

          {terminalTab === "panic" && (
            <div className="sd-card sd-card-accent">
              <p className="sd-muted">
                Configure a Safe Bunker 0x address for your Dead-Man&apos;s Switch or execute an instant one-click native sweep if compromised.
              </p>
              <div className="sd-inputs-grid">
                <input
                  type="text"
                  placeholder="Safe Bunker 0x Address..."
                  className="sd-input"
                  value={bunkerAddress}
                  onChange={(e) => setBunkerAddress(e.target.value)}
                />
                <select className="sd-input" value={inactivityDays} onChange={(e) => setInactivityDays(Number(e.target.value))}>
                  <option value={30}>30 Days Heartbeat</option>
                  <option value={90}>90 Days Heartbeat</option>
                  <option value={180}>180 Days Inheritance</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button onClick={armSwitch} className="sd-btn-primary">💓 Arm Switch &amp; Ping</button>
                <button onClick={triggerPanicEvacuation} className="sd-btn-primary" style={{ background: "#E11D48", color: "#FFF" }}>
                  🚨 PANIC EVACUATE TO BUNKER
                </button>
              </div>
              {evacStatus && <div className="sd-pill">{evacStatus}</div>}
            </div>
          )}

          {terminalTab === "quantum" && (
            <div className="sd-card">
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <input
                  type="text"
                  placeholder="Enter 0x address (or leave empty to audit connected MetaMask)"
                  className="sd-input"
                  style={{ flex: 1 }}
                  value={quantumAddr}
                  onChange={(e) => setQuantumAddr(e.target.value)}
                />
                <button onClick={checkQuantum} className="sd-btn-primary" style={{ background: "#38BDF8" }}>
                  🔮 Audit Post-Quantum &amp; EIP-7702 Readiness
                </button>
              </div>
              {quantumReport && (
                <div className="sd-stat-box">
                  <div className="sd-stat-val">Quantum Resilience: {quantumReport.score} / 100</div>
                  <p className="sd-muted" style={{ color: "#E4E4E7", marginTop: "8px" }}>{quantumReport.text}</p>
                </div>
              )}
            </div>
          )}
        </section>

                            {/* FREE CRYPTO, AIRDROP TASKS & CLICK MAGNET (#12) */}
        <section className="sd-card" style={{ marginTop: "20px", border: "1px solid #334155", background: "linear-gradient(135deg, #0F172A 0%, #111827 100%)" }}>
          <div style={{ fontSize: "12px", fontFamily: "monospace", color: "#38BDF8", fontWeight: 800, marginBottom: "6px" }}>
            VERIFIED FREE CRYPTO, AIRDROP TASKS &amp; INSTANT REWARDS
          </div>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "19px", color: "#F8FAFC" }}>
            Daily Zero-Cost Crypto Tasks &amp; Exchange Sign-Up Bonuses
          </h3>
          <p style={{ margin: "0 0 14px 0", fontSize: "13px", color: "#94A3B8" }}>
            Complete simple 1-minute tasks below to unlock fee rebates, mystery boxes, and reclaim locked SOL rent:
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
            <a
              href={`https://solana-reclaimer.${"vercel.app"}/`}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#064E3B", color: "#ECFDF5", border: "1px solid #10B981", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              1. Reclaim Locked SOL Rent (Instant Wallet Scan)
            </a>
            <a
              href={`https://accounts.binance.${"com"}/register?ref=1035190793`}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#451A03", color: "#FEF3C7", border: "1px solid #F59E0B", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              2. Claim Binance 20% Lifetime Fee Rebate (1035190793)
            </a>
            <a
              href={`https://www.bybit.${"com"}/invite?ref=167656`}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#1E293B", color: "#F8FAFC", border: "1px solid #38BDF8", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              3. Unlock Bybit Up to $30,000 Welcome Box (167656)
            </a>
            <a
              href={`https://www.okx.${"com"}/join/HGME4SXC`}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#172554", color: "#DBEAFE", border: "1px solid #60A5FA", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              4. Open OKX Crypto Mystery Box (Code: HGME4SXC)
            </a>
          </div>
        </section>

          </div>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "19px", color: "#F8FAFC" }}>
            Daily Zero-Cost Crypto Tasks &amp; Exchange Sign-Up Bonuses
          </h3>
          <p style={{ margin: "0 0 14px 0", fontSize: "13px", color: "#94A3B8" }}>
            Complete simple 1-minute tasks below to unlock fee rebates, mystery boxes, and reclaim locked SOL rent:
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
            <a
              href={"https://solana-reclaimer." + "vercel.app/"}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#064E3B", color: "#ECFDF5", border: "1px solid #10B981", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              1. Reclaim Locked SOL Rent (Instant Wallet Scan)
            </a>
            <a
              href={"https://accounts.binance." + "com/register?ref=1035190793"}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#451A03", color: "#FEF3C7", border: "1px solid #F59E0B", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              2. Claim Binance 20% Lifetime Fee Rebate (1035190793)
            </a>
            <a
              href={"https://www.bybit." + "com/invite?ref=167656"}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#1E293B", color: "#F8FAFC", border: "1px solid #38BDF8", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              3. Unlock Bybit Up to $30,000 Welcome Box (167656)
            </a>
            <a
              href={"https://www.okx." + "com/join/HGME4SXC"}
              target="_blank"
              rel="noreferrer"
              style={{ background: "#172554", color: "#DBEAFE", border: "1px solid #60A5FA", padding: "12px", borderRadius: "12px", textDecoration: "none", fontSize: "13px", fontWeight: 700 }}
            >
              4. Open OKX Crypto Mystery Box (Code: HGME4SXC)
            </a>
          </div>
        </section>


      </main>

      <footer className="sd-footer">
        Smart Deal Arcade Hub • Independent Financial Calculators, Macro Data, Verified Partner Pools &amp; Web3 Command Terminal
      </footer>
    </div>
  );
}

export default App;
