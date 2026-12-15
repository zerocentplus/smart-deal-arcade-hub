import React, { useState } from "react"

export function ConnectMetaMask() {
    const [account, setAccount] = useState<string | null>(null)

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

    return (
        <button
            onClick={connectWallet}
            style={{
                background: "#F6851B",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "8px",
                padding: "10px 16px",
                fontWeight: "bold",
                cursor: "pointer",
            }}
        >
            {account
                ? `${account.slice(0, 6)}...${account.slice(-4)}`
                : "Connect MetaMask"}
        </button>
    )
}
