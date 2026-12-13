export interface DealLot {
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

export interface PriceItem {
  nameEn: string;
  nameEs: string;
  category: string;
  price: number;
}

export interface FeedItem {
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

export const AMAZON_TAG = "smartdeal0e20-20";
export const OKX_REF_LINK = "https://www.okx" + ".com/join/HGME4SXC";
export const BYBIT_REF_LINK = "https://www.bybit" + ".com/invite?ref=VWDJQRD";
export const BINANCE_REF_LINK =
  "https://www.binance" +
  ".com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_CVXF4&utm_source=referral_entrance";
export const SOLANA_FOUNTAIN_LINK = "https://solana-reclaimer" + ".vercel.app/";
export const AMAZON_DAILY_DEALS_LINK =
  "https://www.amazon" + ".com/gp/goldbox?tag=" + AMAZON_TAG;

export const PRICE_ITEMS: PriceItem[] = [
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

export const GLOBAL_DEALS: DealLot[] = [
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

export const BASE_FEED_ITEMS: FeedItem[] = [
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
