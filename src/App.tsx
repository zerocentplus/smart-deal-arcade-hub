$c = Get-Clipboard -Raw
$c = $c.Replace("const VIDEOS_LIST: string[] = (YTData as any).YOUTUBE_VIDEOS || [];
const NEWS_LIST: string[] = (YTData as any).YOUTUBE_NEWS_SHORTS || [];
const isOwner = new URLSearchParams(window.location.search).get('admin') === '1';", "const VIDEOS_LIST: string[] = (YTData as any).YOUTUBE_VIDEOS || [];
const NEWS_LIST: string[] = (YTData as any).YOUTUBE_NEWS_SHORTS || [];
const isOwner = new URLSearchParams(window.location.search).get('admin') === '1';`nconst NEWS_LIST: string[] = (YTData as any).YOUTUBE_NEWS_SHORTS || [];`nconst isOwner = new URLSearchParams(window.location.search).get('admin') === '1';")
$c = $c.Replace("const [tab, setTab] = useState<'none'|'shorts'|'news'|'videos'>('shorts');
  const [views, setViews] = useState(0);", "const [tab, setTab] = useState<'none'|'shorts'|'news'|'videos'>('shorts');`n  const [views, setViews] = useState(0);")
$c = $c.Replace("🎬 ვიდეო ({VIDEOS_LIST.length})</button><button type='button' onClick={() => setTab(tab==='news'?'none':'news')} className='sd-tab'>📰 NEWS ({NEWS_LIST.length})</button>{isOwner && <span className='sd-pill'>My Views: {views} (${(views*0.05).toFixed(2)})</span>}", "🎬 ვიდეო ({VIDEOS_LIST.length})</button><button type='button' onClick={() => setTab(tab==='news'?'none':'news')} className='sd-tab'>📰 NEWS ({NEWS_LIST.length})</button>{isOwner && <span className='sd-pill'>My Views: {views} (${(views*0.05).toFixed(2)})</span>}<button type='button' onClick={() => setTab(tab==='news'?'none':'news')} className='sd-tab'>📰 NEWS ({NEWS_LIST.length})</button>{isOwner && <span className='sd-pill'>My Views: {views} (`${(views*0.05).toFixed(2)})</span>}")
$c = $c.Replace("setIdx((idx + 1) % SHORTS_LIST.length); setViews(v => v + 1)", "setIdx((idx + 1) % SHORTS_LIST.length); setViews(v => v + 1); setViews(v => v + 1)")
$c | Set-Clipboard
Write-Host "მზადაა! დაემატა NEWS და პირადი მრიცხველი (?admin=1) — ჩასვით GitHub-ზე src/App.tsx-ში (Ctrl+V)!" -ForegroundColor Green
