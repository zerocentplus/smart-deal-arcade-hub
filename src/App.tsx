import React, { useState } from "react"

export default function App() {
    const [account, setAccount] = useState<string | null>(null)
    const [score, setScore] = useState(0)
    const [targetPos, setTargetPos] = useState({ top: "50%", left: "50%" })
    const [active, setActive] = useState(false)

    const connectWallet = async () => {
        if (typeof window !== "undefined" && (window as any).ethereum) {
            try {
                const accounts = await (window as any).ethereum.request({
                    method: "eth_requestAccounts",
                })
                setAccount(accounts[0])
            } catch (err) {
                console.error("კავშირი გაუქმდა:", err)
            }
        } else {
            alert("გთხოვთ დააყენოთ MetaMask-ის გაფართოება ბრაუზერში!")
        }
    }

    const startGame = () => {
        setScore(0)
        setActive(true)
        moveTarget()
    }

    const moveTarget = () => {
        const top = Math.floor(Math.random() * 70 + 15) + "%"
        const left = Math.floor(Math.random() * 70 + 15) + "%"
        setTargetPos({ top, left })
    }

    const handleHit = () => {
        if (!active) return
        setScore((s) => s + 1)
        moveTarget()
    }

    const deals = [
        { title: "Solana Rent Reclaimer", tag: "0% Fee Promo", discount: "100% Rebate" },
        { title: "EVM Sentinel X-Ray", tag: "Security Pass", discount: "Free Audit" },
        { title: "AevumGuard AI Vault", tag: "Early Access", discount: "50% Gas Save" },
    ]

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#0B0E14",
                color: "#F4F4F5",
                fontFamily: "system-ui, -apple-system, sans-serif",
                padding: "24px",
            }}
        >
            {/* Header with MetaMask */}
            <header
                style={{
                    maxWidth: "1000px",
                    margin: "0 auto 32px auto",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                    borderBottom: "1px solid #1E293B",
                    paddingBottom: "16px",
                }}
            >
                <div>
                    <h1 style={{ margin: 0, fontSize: "22px", color: "#BEF264" }}>
                        Market Reflex Arcade & Deal Aggregator
                    </h1>
                    <p style={{ margin: "4px 0 0 0", fontSize: "13px", color: "#94A3B8" }}>
                        Test your execution speed & unlock Web3 protocol deals
                    </p>
                </div>

                <button
                    onClick={connectWallet}
                    style={{
                        background: "#F6851B",
                        color: "#FFFFFF",
                        border: "none",
                        borderRadius: "10px",
                        padding: "10px 18px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        fontSize: "14px",
                    }}
                >
                    {account
                        ? `🦊 ${account.slice(0, 6)}...${account.slice(-4)}`
                        : "🦊 Connect MetaMask"}
                </button>
            </header>

            <main style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gap: "24px" }}>
                {/* Reflex Arcade Section */}
                <section
                    style={{
                        background: "#111827",
                        border: "1px solid #1F2937",
                        borderRadius: "16px",
                        padding: "24px",
                    }}
                >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                        <h2 style={{ margin: 0, fontSize: "18px" }}>⚡ Market Reflex Arcade</h2>
                        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                            <span style={{ fontWeight: "bold", color: "#BEF264" }}>Score: {score}</span>
                            <button
                                onClick={startGame}
                                style={{
                                    background: "#BEF264",
                                    color: "#09090B",
                                    border: "none",
                                    borderRadius: "8px",
                                    padding: "8px 14px",
                                    fontWeight: "bold",
                                    cursor: "pointer",
                                }}
                            >
                                {active ? "Restart" : "Start Reflex Test"}
                            </button>
                        </div>
                    </div>

                    <div
                        style={{
                            position: "relative",
                            height: "240px",
                            background: "#090D16",
                            borderRadius: "12px",
                            border: "1px dashed #334155",
                            overflow: "hidden",
                        }}
                    >
                        {!active ? (
                            <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B", fontSize: "14px" }}>
                                Press "Start Reflex Test" to snipe market ticks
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
                                    width: "48px",
                                    height: "48px",
                                    fontWeight: "bold",
                                    cursor: "pointer",
                                    boxShadow: "0 0 15px rgba(34, 197, 94, 0.6)",
                                }}
                            >
                                BUY
                            </button>
                        )}
                    </div>
                </section>

                {/* Deal Aggregator Section */}
                <section
                    style={{
                        background: "#111827",
                        border: "1px solid #1F2937",
                        borderRadius: "16px",
                        padding: "24px",
                    }}
                >
                    <h2 style={{ margin: "0 0 16px 0", fontSize: "18px" }}>🔥 Active Protocol Deals</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
                        {deals.map((deal, idx) => (
                            <div
                                key={idx}
                                style={{
                                    background: "#0B0E14",
                                    border: "1px solid #1E293B",
                                    borderRadius: "12px",
                                    padding: "16px",
                                }}
                            >
                                <span style={{ fontSize: "11px", color: "#BEF264", fontWeight: "bold" }}>{deal.tag}</span>
                                <h3 style={{ margin: "8px 0", fontSize: "16px" }}>{deal.title}</h3>
                                <div style={{ fontSize: "13px", color: "#94A3B8" }}>Offer: {deal.discount}</div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    )
}
