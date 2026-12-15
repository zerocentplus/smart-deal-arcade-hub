import React, { useState, useEffect } from "react"

export default function App() {
    const [account, setAccount] = useState<string | null>(null)
    const [walletError, setWalletError] = useState<string | null>(null)

    // Arcade State
    const [score, setScore] = useState(0)
    const [bestScore, setBestScore] = useState(0)
    const [timeLeft, setTimeLeft] = useState(15)
    const [active, setActive] = useState(false)
    const [targetPos, setTargetPos] = useState({ top: "50%", left: "50%" })

    // Filter State
    const [selectedCategory, setSelectedCategory] = useState("ALL")

    useEffect(() => {
        if (!active) return
        if (timeLeft <= 0) {
            setActive(false)
            if (score > bestScore) setBestScore(score)
            return
        }
        const timer = setInterval(() => {
            setTimeLeft((t) => t - 1)
        }, 1000)
        return () => clearInterval(timer)
    }, [active, timeLeft, score, bestScore])

    const connectMetaMaskOnly = async () => {
        setWalletError(null)
        const eth = (window as any).ethereum

        if (!eth) {
            setWalletError("ბრაუზერში MetaMask ვერ მოიძებნა. გთხოვთ დააყენოთ MetaMask.")
            return
        }

        // Strict MetaMask isolation (ignores Bybit / Coinbase / other injected extensions)
        let metamaskProvider = null
        if (Array.isArray(eth.providers)) {
            metamaskProvider = eth.providers.find(
                (p: any) => p.isMetaMask && !p.isBybit && !p.isCoinbaseWallet && !p.isBraveWallet
            )
        } else if (eth.isMetaMask && !eth.isBybit) {
            metamaskProvider = eth
        }

        if (!metamaskProvider) {
            setWalletError(
                "Bybit Wallet ბლოკავს MetaMask-ს. გამორთეთ Bybit გაფართოება ან გახსენით MetaMask."
            )
            return
        }

        try {
            const accounts = await metamaskProvider.request({
                method: "eth_requestAccounts",
            })
            setAccount(accounts[0])
        } catch (err) {
            setWalletError("MetaMask-თან კავშირი გაუქმდა მომხმარებლის მიერ.")
        }
    }

    const startGame = () => {
        setScore(0)
        setTimeLeft(15)
        setActive(true)
        moveTarget()
    }

    const moveTarget = () => {
        const top = Math.floor(Math.random() * 68 + 16) + "%"
        const left = Math.floor(Math.random() * 76 + 12) + "%"
        setTargetPos({ top, left })
    }

    const handleHit = () => {
        if (!active) return
        setScore((s) => s + 1)
        moveTarget()
    }

    const deals = [
        {
            category: "SECURITY",
            title: "EVM Sentinel — Transaction X-Ray",
            desc: "შეამოწმეთ სმარტ-კონტრაქტის ნებართვები ხელმოწერამდე და დაიცავით საფულე დრეინერებისგან.",
            badge: "FREE AUDIT",
            link: "https://vercel.app",
        },
        {
            category: "SOLANA",
            title: "Solana Fountain — Rent Reclaimer",
            desc: "დახურეთ ცარიელი SPL ტოკენის ანგარიშები და დაიბრუნეთ დაბლოკილი SOL საკომისიოები.",
            badge: "0% PLATFORM FEE",
            link: "https://vercel.app",
        },
        {
            category: "AI AGENTS",
            title: "AevumGuard — Autonomous Spending Firewall",
            desc: "დაუწესეთ AI აგენტებს ტრანზაქციის მკაცრი ლიმიტები ონჩეინ სმარტ-კონტრაქტის დონეზე.",
            badge: "NON-CUSTODIAL",
            link: "https://github.io",
        },
        {
            category: "GUIDES",
            title: "ZeroCentPlus Security Lab",
            desc: "ვიზუალური ინსტრუქციები და პროტოკოლის სქემები უსაფრთხო Web3 ოპერაციებისთვის.",
            badge: "VERIFIED LAB",
            link: "https://vercel.app",
        },
    ]

    const filteredDeals =
        selectedCategory === "ALL"
            ? deals
            : deals.filter((d) => d.category === selectedCategory)

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#090C10",
                color: "#F4F4F5",
                fontFamily: "system-ui, -apple-system, sans-serif",
                padding: "24px",
                lineHeight: 1.6,
            }}
        >
            {/* Top Navigation & MetaMask Connect */}
            <header
                style={{
                    maxWidth: "1080px",
                    margin: "0 auto 32px auto",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                    borderBottom: "1px solid #1E293B",
                    paddingBottom: "20px",
                }}
            >
                <div>
                    <div
                        style={{
                            fontSize: "11px",
                            fontWeight: "bold",
                            color: "#BEF264",
                            letterSpacing: "1px",
                            marginBottom: "4px",
                        }}
                    >
                        ZEROCENTPLUS ECOSYSTEM // WEB3 UTILITY HUB
                    </div>
                    <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 800 }}>
                        Market Reflex Arcade & Deal Aggregator
                    </h1>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                    <button
                        onClick={connectMetaMaskOnly}
                        style={{
                            background: account ? "#16A34A" : "#F6851B",
                            color: "#FFFFFF",
                            border: "none",
                            borderRadius: "10px",
                            padding: "11px 20px",
                            fontWeight: "bold",
                            cursor: "pointer",
                            fontSize: "14px",
                            boxShadow: "0 4px 14px rgba(246, 133, 27, 0.35)",
                        }}
                    >
                        {account
                            ? `🦊 MetaMask: ${account.slice(0, 6)}...${account.slice(-4)}`
                            : "🦊 Connect MetaMask"}
                    </button>
                    {walletError && (
                        <span
                            style={{
                                fontSize: "12px",
                                color: "#F87171",
                                marginTop: "6px",
                                maxWidth: "320px",
                                textAlign: "right",
                            }}
                        >
                            {walletError}
                        </span>
                    )}
                </div>
            </header>

            <main style={{ maxWidth: "1080px", margin: "0 auto", display: "grid", gap: "28px" }}>
                {/* Intro & Overview Text */}
                <section
                    style={{
                        background: "#11161F",
                        border: "1px solid #1E293B",
                        borderRadius: "16px",
                        padding: "24px",
                    }}
                >
                    <h2 style={{ margin: "0 0 10px 0", fontSize: "18px", color: "#BEF264" }}>
                        პლატფორმის მიმოხილვა და შესაძლებლობები
                    </h2>
                    <p style={{ margin: "0 0 12px 0", color: "#CBD5E1", fontSize: "14px" }}>
                        <strong>Market Reflex Arcade & Deal Aggregator</strong> აერთიანებს სწრაფი
                        რეაქციის სავარჯიშო არკადას ტრეიდერებისთვის და გადამოწმებულ Web3
                        ინსტრუმენტებს, რომლებიც გეხმარებათ საკომისიოების დაზოგვასა და საფულის
                        უსაფრთხოების კონტროლში.
                    </p>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                            gap: "12px",
                            marginTop: "16px",
                        }}
                    >
                        <div style={{ background: "#0B0F17", padding: "12px", borderRadius: "10px", border: "1px solid #1E293B" }}>
                            <strong style={{ color: "#F4F4F5", fontSize: "13px" }}>1. 100% Non-Custodial</strong>
                            <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#94A3B8" }}>
                                საფულის დაკავშირება ხდება მხოლოდ წაკითხვის რეჟიმში, პირადი გასაღებების გარეშე.
                            </p>
                        </div>
                        <div style={{ background: "#0B0F17", padding: "12px", borderRadius: "10px", border: "1px solid #1E293B" }}>
                            <strong style={{ color: "#F4F4F5", fontSize: "13px" }}>2. Reflex Execution Test</strong>
                            <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#94A3B8" }}>
                                შეამოწმეთ თქვენი რეაქციის სისწრაფე 15-წამიან სავაჭრო სიმულატორში.
                            </p>
                        </div>
                        <div style={{ background: "#0B0F17", padding: "12px", borderRadius: "10px", border: "1px solid #1E293B" }}>
                            <strong style={{ color: "#F4F4F5", fontSize: "13px" }}>3. Verified Web3 Deals</strong>
                            <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#94A3B8" }}>
                                პირდაპირი წვდომა აუდიტის, რენტის დაბრუნებისა და AI დაცვის ხელსაწყოებზე.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Market Reflex Arcade */}
                <section
                    style={{
                        background: "#11161F",
                        border: "1px solid #1E293B",
                        borderRadius: "16px",
                        padding: "24px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "12px",
                            marginBottom: "16px",
                        }}
                    >
                        <div>
                            <h2 style={{ margin: 0, fontSize: "18px" }}>⚡ Market Reflex Arcade</h2>
                            <p style={{ margin: "2px 0 0 0", fontSize: "12px", color: "#94A3B8" }}>
                                დააჭირეთ მწვანე ღილაკს (BUY) რაც შეიძლება სწრაფად 15 წამის განმავლობაში
                            </p>
                        </div>

                        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                            <span style={{ fontSize: "13px", color: "#94A3B8" }}>
                                დრო: <strong style={{ color: "#F4F4F5" }}>{timeLeft}წმ</strong>
                            </span>
                            <span style={{ fontSize: "13px", color: "#94A3B8" }}>
                                ქულა: <strong style={{ color: "#BEF264" }}>{score}</strong>
                            </span>
                            <span style={{ fontSize: "13px", color: "#94A3B8" }}>
                                რეკორდი: <strong style={{ color: "#38BDF8" }}>{bestScore}</strong>
                            </span>
                            <button
                                onClick={startGame}
                                style={{
                                    background: "#BEF264",
                                    color: "#09090B",
                                    border: "none",
                                    borderRadius: "8px",
                                    padding: "9px 16px",
                                    fontWeight: "bold",
                                    cursor: "pointer",
                                    fontSize: "13px",
                                }}
                            >
                                {active ? "თავიდან" : "თამაშის დაწყება"}
                            </button>
                        </div>
                    </div>

                    <div
                        style={{
                            position: "relative",
                            height: "250px",
                            background: "#080B10",
                            borderRadius: "12px",
                            border: "1px dashed #334155",
                            overflow: "hidden",
                        }}
                    >
                        {!active ? (
                            <div
                                style={{
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#64748B",
                                    fontSize: "14px",
                                    gap: "8px",
                                }}
                            >
                                <span>
                                    {score > 0
                                        ? `რაუნდი დასრულდა! თქვენი შედეგია: ${score} ქულა`
                                        : 'დააჭირეთ ღილაკს "თამაშის დაწყება" რეაქციის შესამოწმებლად'}
                                </span>
                            </div>
                        ) : (
                            <button
                                onClick={handleHit}
                                style={{
                                    position: "absolute",
                                    top: targetPos.top,
                                    left: targetPos.left,
                                    transform: "translate(-50%, -50%)",
                                    background: "#22C55E",
                                    color: "#052E16",
                                    border: "none",
                                    borderRadius: "50%",
                                    width: "52px",
                                    height: "52px",
                                    fontWeight: "bold",
                                    cursor: "pointer",
                                    boxShadow: "0 0 18px rgba(34, 197, 94, 0.7)",
                                }}
                            >
                                BUY
                            </button>
                        )}
                    </div>
                </section>

                {/* Deal Aggregator */}
                <section
                    style={{
                        background: "#11161F",
                        border: "1px solid #1E293B",
                        borderRadius: "16px",
                        padding: "24px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "12px",
                            marginBottom: "20px",
                        }}
                    >
                        <h2 style={{ margin: 0, fontSize: "18px" }}>🔥 Active Protocol Deals</h2>

                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                            {["ALL", "SECURITY", "SOLANA", "AI AGENTS", "GUIDES"].map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    style={{
                                        background: selectedCategory === cat ? "#BEF264" : "#0B0F17",
                                        color: selectedCategory === cat ? "#09090B" : "#94A3B8",
                                        border: "1px solid #1E293B",
                                        borderRadius: "8px",
                                        padding: "6px 12px",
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

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                            gap: "16px",
                        }}
                    >
                        {filteredDeals.map((deal, idx) => (
                            <div
                                key={idx}
                                style={{
                                    background: "#0B0F17",
                                    border: "1px solid #1E293B",
                                    borderRadius: "12px",
                                    padding: "18px",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                }}
                            >
                                <div>
                                    <span
                                        style={{
                                            fontSize: "11px",
                                            color: "#BEF264",
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {deal.badge}
                                    </span>
                                    <h3 style={{ margin: "8px 0", fontSize: "16px" }}>
                                        {deal.title}
                                    </h3>
                                    <p style={{ margin: "0 0 16px 0", fontSize: "13px", color: "#94A3B8" }}>
                                        {deal.desc}
                                    </p>
                                </div>

                                <a
                                    href={deal.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                        display: "inline-block",
                                        textAlign: "center",
                                        background: "#1E293B",
                                        color: "#F4F4F5",
                                        textDecoration: "none",
                                        padding: "8px 12px",
                                        borderRadius: "8px",
                                        fontSize: "13px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    გახსნა ↗
                                </a>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    )
}
