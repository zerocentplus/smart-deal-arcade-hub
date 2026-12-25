const STAGES = [
  { tag:"CLIENT TASK 1 / 6 • STARTUP FOUNDER (GLOBAL HUB)", title:"Prepare Treasury Budget & 256-Bit Access Key", desc:"You are launching a Web3 startup. Use Global Hub utilities to generate a local Web Crypto key and calculate your 24-month operational reserve.", toolName:"Open Global Hub Utilities ↗", toolUrl:"https://zerocentplus-global-hub.vercel.app/", opts:["Generate 256-bit local key & calculate monthly reserve on Global Hub","Use '123456' password and guess expenses","Save seed phrase in public browser tab"], ans:0 },
  { tag:"CLIENT TASK 2 / 6 • SOLANA TRADER (SOLANA FOUNTAIN)", title:"Reclaim Locked SOL Rent & Clean Spam Tokens", desc:"After active DEX trading, your wallet has 35 empty SPL/Token-2022 accounts locking up SOL. Use Solana Fountain to batch-close them and scan Freeze traps.", toolName:"Open Solana Fountain ↗", toolUrl:"https://solana-reclaimer.vercel.app/", opts:["Batch-close empty accounts for 90% SOL payout & scan Freeze authorities","Send SOL to an unknown 'rent-refund' Telegram bot","Ignore locked SOL and sign random claim popups"], ans:0 },
  { tag:"CLIENT TASK 3 / 6 • DEFI INVESTOR (EVM SENTINEL)", title:"Inspect Bridge Calldata & Revoke Old Approvals", desc:"Before depositing liquidity on Arbitrum/Base, inspect the raw transaction calldata and revoke risky unlimited ERC-20 token approvals.", toolName:"Open EVM Sentinel ↗", toolUrl:"https://evm-sentinel-ruddy.vercel.app/", opts:["Decode calldata via Pre-Sign X-Ray & revoke MAX_UINT256 allowances","Approve unlimited spending for every unverified contract","Disable wallet simulation warnings"], ans:0 },
  { tag:"CLIENT TASK 4 / 6 • AI ENGINEER (AEVUMGUARD / LAB)", title:"Configure Autonomous AI Agent Spend Limits", desc:"Your automated AI payment agent runs 24/7. Configure per-transaction spend caps, merchant allowlists, and an emergency kill-switch.", toolName:"Open Visual Lab & AevumGuard ↗", toolUrl:"https://zerocentplus-lab.vercel.app/", opts:["Set deterministic per-tx cap, merchant allowlist & owner kill-switch","Give the AI bot unlimited wallet access","Remove session expiration timers"], ans:0 },
  { tag:"CLIENT TASK 5 / 6 • BITCOIN HOLDER (AUDIT SUITE)", title:"Verify Cold-Storage Transfer & PSBT Change Output", desc:"You are transferring BTC from your hardware wallet. Verify every character against Address Poisoning and inspect PSBT change outputs locally.", toolName:"Open Security Audit Suite ↗", toolUrl:"https://zerocentplus.gumroad.com/l/lqiqrs", opts:["Verify full address match & inspect PSBT change address before signing","Copy address from a 1-satoshi dust transaction in history","Sign blind hex without checking change output"], ans:0 },
  { tag:"CLIENT TASK 6 / 6 • PROTOCOL ARCHITECT (HORIZON LAB)", title:"Upgrade Vault Keys to Post-Quantum Cryptography", desc:"Future-proof your long-term research archive and multi-sig keys using Horizon Quantum Lab's post-quantum signature simulation.", toolName:"Open Horizon Quantum Lab ↗", toolUrl:"https://zerocentplus-horizon.vercel.app/", opts:["Execute Post-Quantum key rotation & timestamp proof (+200 ZCP)","Keep deprecated single-key unencrypted backups","Skip cryptographic verification"], ans:0 }
];

let cur = 0;
let pts = parseInt(localStorage.getItem('zcp_pts')) || 0;

function setMLang(l) { localStorage.setItem('zcp_lang', l); }

function renderMission() {
  document.getElementById('mPts').innerText = pts;
  const bar = document.getElementById('stepBar');
  bar.innerHTML = '';
  for (let i = 0; i < STAGES.length; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i < cur ? ' done' : (i === cur ? ' active' : ''));
    bar.appendChild(d);
  }
  if (cur >= STAGES.length) {
    document.getElementById('mTag').innerText = "WORKDAY COMPLETE // ALL 6 CLIENT TASKS SOLVED";
    document.getElementById('mTitle').innerText = "All Client Operations Completed! +200 ZCP Credited";
    document.getElementById('mDesc').innerText = "You used every ZeroCentPlus tool in real-world workflows. Return to the Simulator to claim monthly pool rewards or start a new shift.";
    document.getElementById('mToolLink').style.display = 'none';
    document.getElementById('mChoices').innerHTML = '<a href="index.html" class="btn">Return to Simulator & Claim Pool →</a>';
    return;
  }
  const s = STAGES[cur];
  document.getElementById('mTag').innerText = s.tag;
  document.getElementById('mTitle').innerText = s.title;
  document.getElementById('mDesc').innerText = s.desc;
  const tl = document.getElementById('mToolLink');
  tl.innerText = s.toolName; tl.href = s.toolUrl;
  const box = document.getElementById('mChoices');
  box.innerHTML = '';
  s.opts.forEach((txt, idx) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.innerText = txt;
    b.onclick = () => {
      if (idx === s.ans) {
        pts += (cur === STAGES.length - 1) ? 200 : 35;
        localStorage.setItem('zcp_pts', pts);
        cur++;
        document.getElementById('mMsg').innerText = "Client task solved using ZeroCentPlus tool! Moving to next client...";
        renderMission();
      } else {
        document.getElementById('mMsg').innerText = "Action failed! Open the ZeroCentPlus tool above and apply the safe non-custodial workflow.";
      }
    };
    box.appendChild(b);
  });
}
renderMission();
