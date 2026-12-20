export interface DealItem {
  id: string;
  name: string;
  badge: string;
  commission: string;
  description: string;
  code?: string;
  url: string;
  cta: string;
}

export interface DealCategory {
  id: string;
  title: string;
  subtitle: string;
  items: DealItem[];
}

export const DEAL_CATEGORIES: DealCategory[] = [
  {
    id: "crypto",
    title: "Crypto Exchanges & Fee Rebate Pools",
    subtitle: "20%–50% lifetime trading fee kickbacks & welcome mystery boxes",
    items: [
      {
        id: "okx",
        name: "OKX Exchange",
        badge: "TOP REBATE • 20% KICKBACK",
        commission: "Up to 10,000 USDT Mystery Box",
        description: "Global Tier-1 spot & derivatives exchange with Web3 wallet integration and automated fee rebates.",
        code: "HGME4SXC",
        url: "https://okx.com",
        cta: "Claim OKX Rebate",
      },
      {
        id: "binance",
        name: "Binance",
        badge: "HIGHEST LIQUIDITY",
        commission: "20% Spot & Futures Fee Discount",
        description: "World's largest digital asset exchange with Launchpool access, Earn vaults, and institutional liquidity.",
        code: "1035190793",
        url: "https://binance.com",
        cta: "Activate Binance Pool",
      },
      {
        id: "bybit",
        name: "Bybit",
        badge: "DERIVATIVES PRO",
        commission: "Up to $30,000 Deposit Rewards",
        description: "High-speed matching engine, Unified Trading Account, and copy-trading leaderboards.",
        code: "167656",
        url: "https://bybit.com",
        cta: "Open Bybit Account",
      },
      {
        id: "kraken",
        name: "Kraken Pro",
        badge: "SECURITY & FIAT RAILS",
        commission: "Low Maker/Taker Pro Tiers",
        description: "Regulated fiat-to-crypto gateway with SEPA/SWIFT wire support and proof-of-reserves audits.",
        url: "https://kraken.com",
        cta: "Trade on Kraken",
      },
    ],
  },
  {
    id: "brokers",
    title: "Stock Brokers & ETF Platforms",
    subtitle: "Regulated S&P 500, fractional shares, and multi-currency brokerage accounts",
    items: [
      {
        id: "ibkr",
        name: "Interactive Brokers (IBKR)",
        badge: "INSTITUTIONAL GRADE",
        commission: "Up to $1,000 IBKR Stock Bonus",
        description: "Direct market access to 150+ global exchanges, lowest margin rates, and fractional US/EU equities.",
        url: "https://interactivebrokers.com",
        cta: "Open IBKR Account",
      },
      {
        id: "freedom24",
        name: "Freedom24",
        badge: "EU & IPO ACCESS",
        commission: "Up to 20 Free Stocks Welcome Pack",
        description: "NASDAQ-listed European broker offering US/EU stocks, ETFs, and high-yield D-Account savings.",
        url: "https://freedom24.com",
        cta: "Claim Free Stocks",
      },
      {
        id: "etoro",
        name: "eToro",
        badge: "SOCIAL COPYTRADING",
        commission: "0% Commission on Stocks",
        description: "Copy top-performing global investors automatically across equities, ETFs, and commodities.",
        url: "https://etoro.com",
        cta: "Explore eToro",
      },
      {
        id: "trading212",
        name: "Trading 212",
        badge: "FRACTIONAL PIES",
        commission: "Free Fractional Share up to €100",
        description: "Automated dividend reinvestment pies, multi-currency card, and high daily interest on uninvested cash.",
        url: "https://trading212.com",
        cta: "Get Free Share",
      },
    ],
  },
  {
    id: "radar",
    title: "Deal Radar — Auctions, Vintage & Tech",
    subtitle: "Curated global marketplaces, collectibles, and state/bank asset auctions",
    items: [
      {
        id: "amazon",
        name: "Amazon Tech & Hardware Deals",
        badge: "PARTNER TAG: smartdeal0e20-20",
        commission: "Daily Lightning Deals & Hardware",
        description: "Curated laptops, cold storage hardware wallets, workstations, and home office gear.",
        code: "smartdeal0e20-20",
        url: "https://amazon.com",
        cta: "Browse Amazon Deals",
      },
      {
        id: "ebay",
        name: "eBay Global Auctions",
        badge: "REFURBISHED & RARE",
        commission: "Verified Refurbished & Collector Bids",
        description: "Real-time bidding on rare electronics, vintage watches, and certified manufacturer-refurbished tech.",
        url: "https://ebay.com",
        cta: "Scan eBay Auctions",
      },
      {
        id: "catawiki",
        name: "Catawiki Curated Auctions",
        badge: "EXPERT-VETTED VINTAGE",
        commission: "Weekly Rare Art, Watches & Coins",
        description: "European online auction house for specialist-verified collectibles, luxury timepieces, and classic items.",
        url: "https://catawiki.com",
        cta: "Enter Catawiki",
      },
      {
        id: "etsy",
        name: "Etsy Vintage & Custom",
        badge: "HANDMADE & VINTAGE",
        commission: "Unique Collectibles & Custom Gear",
        description: "Independent creators, vintage finds, and custom desk accessories worldwide.",
        url: "https://etsy.com",
        cta: "Explore Etsy",
      },
      {
        id: "eauction",
        name: "eAuction.ge — Asset & Property Radar",
        badge: "STATE & BANK AUCTIONS (GE)",
        commission: "Real Estate, Vehicles & Equipment",
        description: "Official electronic auction monitor for discounted real estate, vehicles, and commercial assets in Georgia.",
        url: "https://eauction.ge",
        cta: "Monitor eAuction.ge",
      },
    ],
  },
  {
    id: "security_saas",
    title: "Cybersecurity, Cloud Hosting & AI SaaS",
    subtitle: "Essential OpSec stack for traders, builders, and automated workflows",
    items: [
      {
        id: "nordvpn",
        name: "NordVPN + Threat Protection",
        badge: "CRYPTO OPSEC",
        commission: "Up to 74% Off + 3 Months Free",
        description: "Encrypted RPC/exchange connections, anti-malware tracker blocker, and dedicated IP protection.",
        url: "https://nordvpn.com",
        cta: "Secure Connection",
      },
      {
        id: "surfshark",
        name: "Surfshark One",
        badge: "UNLIMITED DEVICES",
        commission: "80%+ Discount + CleanWeb",
        description: "Protect all desktop and mobile trading terminals under one account with Rotating IP.",
        url: "https://surfshark.com",
        cta: "Get Surfshark",
      },
      {
        id: "1password",
        name: "1Password",
        badge: "ZERO-KNOWLEDGE VAULT",
        commission: "14-Day Free Trial • Passkey Ready",
        description: "Encrypted vault for exchange 2FA keys, API secrets, and hardware backup codes.",
        url: "https://1password.com",
        cta: "Protect Credentials",
      },
      {
        id: "hostinger",
        name: "Hostinger Cloud & VPS",
        badge: "FAST WEB DEPLOY",
        commission: "Up to 79% Off + Free Domain",
        description: "NVMe cloud hosting and KVM VPS servers for trading bots, web apps, and landing pages.",
        url: "https://hostinger.com",
        cta: "Launch VPS",
      },
      {
        id: "digitalocean",
        name: "DigitalOcean",
        badge: "DEVELOPER CLOUD",
        commission: "$200 Free Credit for 60 Days",
        description: "Scalable Droplets, managed databases, and Kubernetes clusters for production apps.",
        url: "https://digitalocean.com",
        cta: "Claim $200 Credit",
      },
      {
        id: "make",
        name: "Make.com Automation",
        badge: "NO-CODE WORKFLOWS",
        commission: "1,000 Free Ops/Month",
        description: "Connect webhooks, Telegram alerts, Google Sheets, and AI agents visually.",
        url: "https://make.com",
        cta: "Build Automations",
      },
      {
        id: "notion",
        name: "Notion AI Workspace",
        badge: "PORTFOLIO & DOCS",
        commission: "Free Personal & Startup Plans",
        description: "All-in-one workspace for tracking investment theses, deal pipelines, and team wikis.",
        url: "https://notion.so",
        cta: "Start with Notion",
      },
    ],
  },
];

export const MACRO_OPEN_DATA = [
  {
    source: "World Bank Open Data",
    metric: "Global GDP & Inflation Indicators",
    value: "Live API / CSV",
    note: "Compare sovereign inflation rates against mortgage & dividend yields before locking long-term capital.",
    url: "https://worldbank.org",
  },
  {
    source: "IMF DataMapper",
    metric: "Real GDP Growth & Policy Rates",
    value: "2026–2027 Outlook",
    note: "International Monetary Fund macro forecasts across emerging and developed markets.",
    url: "https://imf.org",
  },
  {
    source: "World Bank Real Estate & Credit",
    metric: "Domestic Credit & Lending Rates",
    value: "Benchmark Data",
    note: "Evaluate real interest spread (Nominal Mortgage Rate minus CPI Inflation).",
    url: "https://worldbank.org",
  },
];

export const PRICE_GUESS_ASSETS = [
  { name: "Bitcoin (BTC)", price: 96400, display: "$96,400" },
  { name: "Gold (1 oz XAU)", price: 2680, display: "$2,680" },
  { name: "Ethereum (ETH)", price: 3420, display: "$3,420" },
  { name: "S&P 500 Index", price: 6050, display: "6,050 pts" },
  { name: "Solana (SOL)", price: 215, display: "$215" },
  { name: "NVIDIA (NVDA)", price: 138, display: "$138" },
  { name: "Tbilisi Prime Sq.m Avg", price: 1450, display: "$1,450/m²" },
  { name: "Brent Crude Oil (bbl)", price: 74, display: "$74" },
];
