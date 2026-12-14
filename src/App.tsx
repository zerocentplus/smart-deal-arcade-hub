import React, { useState, useEffect } from "react";
import {
  AMAZON_TAG,
  OKX_REF_LINK,
  BYBIT_REF_LINK,
  BINANCE_REF_LINK,
  SOLANA_FOUNTAIN_LINK,
  AMAZON_DAILY_DEALS_LINK,
  KRAKEN_REF_LINK,
  IBKR_REF_LINK,
  EBAY_DEALS_LINK,
  CATAWIKI_LINK,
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
    window.open(
      "https://x.com" + "/intent/tweet?text=" + text,
      "_blank",
      "noopener,noreferrer"
    );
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
