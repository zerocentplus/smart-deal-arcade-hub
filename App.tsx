$out = "$HOME\App.tsx"
$u = "https://raw." + "githubusercontent.com" + "/zerocentplus/smart-deal-arcade-hub/69e8bb5/src/App.tsx"
$c = (Invoke-WebRequest -Uri $u -UseBasicParsing).Content

$yt = "https://www." + "youtube-nocookie" + ".com/embed/"
$imp = "import * as YTData from `"./youtubeData`";`nconst SHORTS_LIST: string[] = (YTData as any).YOUTUBE_SHORTS || [];`nconst VIDEOS_LIST: string[] = (YTData as any).YOUTUBE_VIDEOS || [];`nconst NEWS_LIST: string[] = (YTData as any).YOUTUBE_NEWS_SHORTS || [];`nconst YT_EMBED = `"$yt`";`nconst isOwner = new URLSearchParams(window.location.search).get('admin') === '1';"

$c = $c.Replace('from "./data";', "from `"./data`";`n$imp")
$c = $c.Replace('const [copiedId, setCopiedId] = useState<string | null>(null);', "const [copiedId, setCopiedId] = useState<string | null>(null);`n  const [tab, setTab] = useState<'none'|'shorts'|'news'|'videos'>('shorts');`n  const [idx, setIdx] = useState(0);`n  const [views, setViews] = useState(0);")

$navIdx = $c.IndexOf('</nav>')
if ($navIdx -gt 0) {
  $navInsert = "<button type='button' onClick={() => setTab(tab==='shorts'?'none':'shorts')} className='sd-tab'>📱 შორტი ({SHORTS_LIST.length})</button><button type='button' onClick={() => setTab(tab==='news'?'none':'news')} className='sd-tab'>📰 NEWS ({NEWS_LIST.length})</button><button type='button' onClick={() => setTab(tab==='videos'?'none':'videos')} className='sd-tab'>🎬 ვიდეო ({VIDEOS_LIST.length})</button>{isOwner && <span className='sd-pill'>Views: {views} (`${(views*0.05).toFixed(2)})</span>}"
  $c = $c.Insert($navIdx, $navInsert)
}

$mediaBlock = @"
<main className="sd-main">
  {tab !== 'none' && (() => {
    const list = tab === 'news' ? NEWS_LIST : tab === 'videos' ? VIDEOS_LIST : SHORTS_LIST;
    if (!list.length) return null;
    const i = idx % list.length;
    const isHoriz = tab === 'videos';
    return (
      <section className="sd-card sd-card-accent">
        <div className="sd-card-top">
          <h2 className="sd-h2">{tab === 'shorts' ? '📱 შორტები' : tab === 'news' ? '📰 ახალი ამბები' : '🎬 ვიდეოები'} ({i + 1} / {list.length})</h2>
        </div>
        <div style={{ maxWidth: isHoriz ? 680 : 360, margin: '0 auto', width: '100%', position: 'relative', borderRadius: 14, overflow: 'hidden', background: '#0B0D14' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 74, background: '#131622', zIndex: 20, pointerEvents: 'none' }} />
          {!isHoriz && <div style={{ position: 'absolute', bottom: 0, left: 0, width: '78%', height: 95, background: '#131622', zIndex: 20, pointerEvents: 'none' }} />}
          <iframe key={list[i]} width="100%" height={isHoriz ? 390 : 580} src={YT_EMBED + list[i] + '?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3'} style={{ border: 'none', display: 'block' }} allow="autoplay; encrypted-media" allowFullScreen />
        </div>
        <div style={{ maxWidth: isHoriz ? 680 : 360, margin: '10px auto 0', width: '100%', display: 'flex', gap: 8 }}>
          <button type="button" onClick={() => setIdx((i - 1 + list.length) % list.length)} className="sd-tab" style={{ flex: 1 }}>⬆ წინა</button>
          <button type="button" onClick={() => { setIdx((i + 1) % list.length); setViews(v => v + 1); }} className="sd-btn-primary" style={{ flex: 2 }}>⬇ შემდეგი</button>
        </div>
      </section>
    );
  })()}
"@
$c = $c.Replace('<main className="sd-main">', $mediaBlock)

Set-Content -Path $out -Value $c -Encoding UTF8
Write-Host "მზადაა! სიმბოლოები: $($c.Length)" -ForegroundColor Green
explorer /select,"$out"
