$raw = Get-Clipboard -Raw
$ytConst = 'const YT_EMBED = "https://www." + "youtube-nocookie" + ".com/embed/";'
$raw = $raw.Replace('from "./data";
import { YOUTUBE_SHORTS, YOUTUBE_VIDEOS } from "./youtubeData";
const YT_EMBED = "https://www." + "youtube-nocookie" + ".com/embed/";
import { YOUTUBE_SHORTS, YOUTUBE_VIDEOS } from "./youtubeData";
const YT_EMBED = "https://www." + "youtube-nocookie" + ".com/embed/";
import { YOUTUBE_SHORTS, YOUTUBE_VIDEOS } from "./youtubeData";
const YT_EMBED = "https://www." + "youtube-nocookie" + ".com/embed/";', "from `"./data`";`nimport { YOUTUBE_SHORTS, YOUTUBE_VIDEOS } from `"./youtubeData`";`n$ytConst")

$stateReplace = @'
const [copiedId, setCopiedId] = useState<string | null>(null);
  const [tab, setTab] = useState<"none" | "shorts" | "videos">("shorts");
  const [idx, setIdx] = useState(0);
  const [bonus, setBonus] = useState(0);
  const next = () => { setIdx((i) => (i + 1) % YOUTUBE_SHORTS.length); setBonus((b) => +(b + 0.05).toFixed(2)); };
  const prev = () => setIdx((i) => (i - 1 + YOUTUBE_SHORTS.length) % YOUTUBE_SHORTS.length);
  const [tab, setTab] = useState<"none" | "shorts" | "videos">("shorts");
  const [idx, setIdx] = useState(0);
  const [bonus, setBonus] = useState(0);
  const next = () => { setIdx((i) => (i + 1) % YOUTUBE_SHORTS.length); setBonus((b) => +(b + 0.05).toFixed(2)); };
  const prev = () => setIdx((i) => (i - 1 + YOUTUBE_SHORTS.length) % YOUTUBE_SHORTS.length);
  const [mediaView, setMediaView] = useState<"none" | "shorts" | "videos">("shorts");
  const [shortIndex, setShortIndex] = useState(0);
  const [scrollEarnings, setScrollEarnings] = useState(0);
  const nextShort = () => {
    if (!YOUTUBE_SHORTS.length) return;
    setShortIndex((p) => (p + 1) % YOUTUBE_SHORTS.length);
    setScrollEarnings((e) => Number((e + 0.05).toFixed(2)));
  };
  const prevShort = () => {
    if (!YOUTUBE_SHORTS.length) return;
    setShortIndex((p) => (p - 1 + YOUTUBE_SHORTS.length) % YOUTUBE_SHORTS.length);
  };
  const [mediaView, setMediaView] = useState<"none" | "shorts" | "videos">("shorts");
  const [shortIndex, setShortIndex] = useState(0);
  const [scrollEarnings, setScrollEarnings] = useState(0);
  const nextShort = () => {
    if (!YOUTUBE_SHORTS.length) return;
    setShortIndex((p) => (p + 1) % YOUTUBE_SHORTS.length);
    setScrollEarnings((e) => Number((e + 0.05).toFixed(2)));
  };
  const prevShort = () => {
    if (!YOUTUBE_SHORTS.length) return;
    setShortIndex((p) => (p - 1 + YOUTUBE_SHORTS.length) % YOUTUBE_SHORTS.length);
  };
'@
$raw = $raw.Replace('const [copiedId, setCopiedId] = useState<string | null>(null);
  const [tab, setTab] = useState<"none" | "shorts" | "videos">("shorts");
  const [idx, setIdx] = useState(0);
  const [bonus, setBonus] = useState(0);
  const next = () => { setIdx((i) => (i + 1) % YOUTUBE_SHORTS.length); setBonus((b) => +(b + 0.05).toFixed(2)); };
  const prev = () => setIdx((i) => (i - 1 + YOUTUBE_SHORTS.length) % YOUTUBE_SHORTS.length);
  const [tab, setTab] = useState<"none" | "shorts" | "videos">("shorts");
  const [idx, setIdx] = useState(0);
  const [bonus, setBonus] = useState(0);
  const next = () => { setIdx((i) => (i + 1) % YOUTUBE_SHORTS.length); setBonus((b) => +(b + 0.05).toFixed(2)); };
  const prev = () => setIdx((i) => (i - 1 + YOUTUBE_SHORTS.length) % YOUTUBE_SHORTS.length);
  const [mediaView, setMediaView] = useState<"none" | "shorts" | "videos">("shorts");
  const [shortIndex, setShortIndex] = useState(0);
  const [scrollEarnings, setScrollEarnings] = useState(0);
  const nextShort = () => {
    if (!YOUTUBE_SHORTS.length) return;
    setShortIndex((p) => (p + 1) % YOUTUBE_SHORTS.length);
    setScrollEarnings((e) => Number((e + 0.05).toFixed(2)));
  };
  const prevShort = () => {
    if (!YOUTUBE_SHORTS.length) return;
    setShortIndex((p) => (p - 1 + YOUTUBE_SHORTS.length) % YOUTUBE_SHORTS.length);
  };', $stateReplace)

$navReplace = @'
          <button onClick={() => setMediaView(mediaView === "shorts" ? "none" : "shorts")} className={`sd-tab ${mediaView === "shorts" ? "active" : ""}`}>📱 შორტი ({YOUTUBE_SHORTS.length})</button>
          <button onClick={() => setMediaView(mediaView === "videos" ? "none" : "videos")} className={`sd-tab ${mediaView === "videos" ? "active" : ""}`}>🎬 ვიდეო ({YOUTUBE_VIDEOS.length})</button>
                  <button onClick={() => setMediaView(mediaView === "shorts" ? "none" : "shorts")} className={`sd-tab ${mediaView === "shorts" ? "active" : ""}`}>📱 შორტი ({YOUTUBE_SHORTS.length})</button>
          <button onClick={() => setMediaView(mediaView === "videos" ? "none" : "videos")} className={`sd-tab ${mediaView === "videos" ? "active" : ""}`}>🎬 ვიდეო ({YOUTUBE_VIDEOS.length})</button>
                  <button onClick={() => setTab(tab === "shorts" ? "none" : "shorts")} className="sd-tab">📱 შორტი ({YOUTUBE_SHORTS.length})</button>
          <button onClick={() => setTab(tab === "videos" ? "none" : "videos")} className="sd-tab">🎬 ვიდეო ({YOUTUBE_VIDEOS.length})</button>
                  <button onClick={() => setTab(tab === "shorts" ? "none" : "shorts")} className="sd-tab">📱 შორტი ({YOUTUBE_SHORTS.length})</button>
          <button onClick={() => setTab(tab === "videos" ? "none" : "videos")} className="sd-tab">🎬 ვიდეო ({YOUTUBE_VIDEOS.length})</button>
        </nav>
'@
$raw = $raw.Replace('          <button onClick={() => setMediaView(mediaView === "shorts" ? "none" : "shorts")} className={`sd-tab ${mediaView === "shorts" ? "active" : ""}`}>📱 შორტი ({YOUTUBE_SHORTS.length})</button>
          <button onClick={() => setMediaView(mediaView === "videos" ? "none" : "videos")} className={`sd-tab ${mediaView === "videos" ? "active" : ""}`}>🎬 ვიდეო ({YOUTUBE_VIDEOS.length})</button>
                  <button onClick={() => setTab(tab === "shorts" ? "none" : "shorts")} className="sd-tab">📱 შორტი ({YOUTUBE_SHORTS.length})</button>
          <button onClick={() => setTab(tab === "videos" ? "none" : "videos")} className="sd-tab">🎬 ვიდეო ({YOUTUBE_VIDEOS.length})</button>
                  <button onClick={() => setTab(tab === "shorts" ? "none" : "shorts")} className="sd-tab">📱 შორტი ({YOUTUBE_SHORTS.length})</button>
          <button onClick={() => setTab(tab === "videos" ? "none" : "videos")} className="sd-tab">🎬 ვიდეო ({YOUTUBE_VIDEOS.length})</button>
        </nav>', $navReplace)

$mainReplace = @'
<main className="sd-main">
          {tab === "shorts" && YOUTUBE_SHORTS.length > 0 && (
            <section className="sd-card sd-card-accent">
              <div className="sd-card-top"><h2>📱 შორტები ({idx + 1}/{YOUTUBE_SHORTS.length})</h2><span className="sd-pill">${bonus.toFixed(2)}</span></div>
              <div style={{ maxWidth: 360, margin: "0 auto" }}>
                <iframe key={YOUTUBE_SHORTS[idx]} width="100%" height="600" src={`${YT_EMBED}${YOUTUBE_SHORTS[idx]}?autoplay=1&rel=0`} allowFullScreen />
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button onClick={prev} className="sd-tab">⬆ წინა</button>
                  <button onClick={next} className="sd-btn-primary">⬇ შემდეგი (+$0.05)</button>
                </div>
              </div>
            </section>
          )}
          {tab === "videos" && YOUTUBE_VIDEOS.length > 0 && (
            <div className="sd-grid-3">{YOUTUBE_VIDEOS.map((id) => <iframe key={id} width="100%" height="210" src={`${YT_EMBED}${id}`} allowFullScreen />)}</div>
          )}
          {tab === "shorts" && YOUTUBE_SHORTS.length > 0 && (
            <section className="sd-card sd-card-accent">
              <div className="sd-card-top"><h2>📱 შორტები ({idx + 1}/{YOUTUBE_SHORTS.length})</h2><span className="sd-pill">${bonus.toFixed(2)}</span></div>
              <div style={{ maxWidth: 360, margin: "0 auto" }}>
                <iframe key={YOUTUBE_SHORTS[idx]} width="100%" height="600" src={`${YT_EMBED}${YOUTUBE_SHORTS[idx]}?autoplay=1&rel=0`} allowFullScreen />
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button onClick={prev} className="sd-tab">⬆ წინა</button>
                  <button onClick={next} className="sd-btn-primary">⬇ შემდეგი (+$0.05)</button>
                </div>
              </div>
            </section>
          )}
          {tab === "videos" && YOUTUBE_VIDEOS.length > 0 && (
            <div className="sd-grid-3">{YOUTUBE_VIDEOS.map((id) => <iframe key={id} width="100%" height="210" src={`${YT_EMBED}${id}`} allowFullScreen />)}</div>
          )}
          {mediaView === "shorts" && YOUTUBE_SHORTS.length > 0 && (
            <section className="sd-card sd-card-accent">
              <div className="sd-card-top">
                <h2 className="sd-h2">📱 Fun Shorts Feed ({shortIndex + 1} / {YOUTUBE_SHORTS.length})</h2>
                <span className="sd-pill">Scroll Bonus: ${scrollEarnings.toFixed(2)}</span>
              </div>
              <div style={{ maxWidth: "360px", margin: "0 auto", width: "100%" }}>
                <iframe key={YOUTUBE_SHORTS[shortIndex]} width="100%" height="620" src={`${YT_EMBED}${YOUTUBE_SHORTS[shortIndex]}?autoplay=1&rel=0&modestbranding=1`} style={{ borderRadius: "14px", border: "1px solid #272B3A" }} allow="autoplay; encrypted-media" allowFullScreen />
                <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
                  <button onClick={prevShort} className="sd-tab" style={{ flex: 1 }}>⬆ წინა</button>
                  <button onClick={nextShort} className="sd-btn-primary" style={{ flex: 2 }}>⬇ შემდეგი (+$0.05)</button>
                </div>
              </div>
            </section>
          )}
          {mediaView === "videos" && YOUTUBE_VIDEOS.length > 0 && (
            <section>
              <h2 className="sd-h2">🎬 ვიდეო გალერეა</h2>
              <div className="sd-grid-3">
                {YOUTUBE_VIDEOS.map((vid) => (
                  <div key={vid} className="sd-card">
                    <iframe width="100%" height="210" src={`${YT_EMBED}${vid}?rel=0&modestbranding=1`} style={{ borderRadius: "10px", border: "none" }} allow="encrypted-media" allowFullScreen />
                  </div>
                ))}
              </div>
            </section>
          )}
          {mediaView === "shorts" && YOUTUBE_SHORTS.length > 0 && (
            <section className="sd-card sd-card-accent">
              <div className="sd-card-top">
                <h2 className="sd-h2">📱 Fun Shorts Feed ({shortIndex + 1} / {YOUTUBE_SHORTS.length})</h2>
                <span className="sd-pill">Scroll Bonus: ${scrollEarnings.toFixed(2)}</span>
              </div>
              <div style={{ maxWidth: "360px", margin: "0 auto", width: "100%" }}>
                <iframe key={YOUTUBE_SHORTS[shortIndex]} width="100%" height="620" src={`${YT_EMBED}${YOUTUBE_SHORTS[shortIndex]}?autoplay=1&rel=0&modestbranding=1`} style={{ borderRadius: "14px", border: "1px solid #272B3A" }} allow="autoplay; encrypted-media" allowFullScreen />
                <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
                  <button onClick={prevShort} className="sd-tab" style={{ flex: 1 }}>⬆ წინა</button>
                  <button onClick={nextShort} className="sd-btn-primary" style={{ flex: 2 }}>⬇ შემდეგი (+$0.05)</button>
                </div>
              </div>
            </section>
          )}
          {mediaView === "videos" && YOUTUBE_VIDEOS.length > 0 && (
            <section>
              <h2 className="sd-h2">🎬 ვიდეო გალერეა</h2>
              <div className="sd-grid-3">
                {YOUTUBE_VIDEOS.map((vid) => (
                  <div key={vid} className="sd-card">
                    <iframe width="100%" height="210" src={`${YT_EMBED}${vid}?rel=0&modestbranding=1`} style={{ borderRadius: "10px", border: "none" }} allow="encrypted-media" allowFullScreen />
                  </div>
                ))}
              </div>
            </section>
          )}
'@
$raw = $raw.Replace('<main className="sd-main">
          {tab === "shorts" && YOUTUBE_SHORTS.length > 0 && (
            <section className="sd-card sd-card-accent">
              <div className="sd-card-top"><h2>📱 შორტები ({idx + 1}/{YOUTUBE_SHORTS.length})</h2><span className="sd-pill">${bonus.toFixed(2)}</span></div>
              <div style={{ maxWidth: 360, margin: "0 auto" }}>
                <iframe key={YOUTUBE_SHORTS[idx]} width="100%" height="600" src={`${YT_EMBED}${YOUTUBE_SHORTS[idx]}?autoplay=1&rel=0`} allowFullScreen />
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button onClick={prev} className="sd-tab">⬆ წინა</button>
                  <button onClick={next} className="sd-btn-primary">⬇ შემდეგი (+$0.05)</button>
                </div>
              </div>
            </section>
          )}
          {tab === "videos" && YOUTUBE_VIDEOS.length > 0 && (
            <div className="sd-grid-3">{YOUTUBE_VIDEOS.map((id) => <iframe key={id} width="100%" height="210" src={`${YT_EMBED}${id}`} allowFullScreen />)}</div>
          )}
          {tab === "shorts" && YOUTUBE_SHORTS.length > 0 && (
            <section className="sd-card sd-card-accent">
              <div className="sd-card-top"><h2>📱 შორტები ({idx + 1}/{YOUTUBE_SHORTS.length})</h2><span className="sd-pill">${bonus.toFixed(2)}</span></div>
              <div style={{ maxWidth: 360, margin: "0 auto" }}>
                <iframe key={YOUTUBE_SHORTS[idx]} width="100%" height="600" src={`${YT_EMBED}${YOUTUBE_SHORTS[idx]}?autoplay=1&rel=0`} allowFullScreen />
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button onClick={prev} className="sd-tab">⬆ წინა</button>
                  <button onClick={next} className="sd-btn-primary">⬇ შემდეგი (+$0.05)</button>
                </div>
              </div>
            </section>
          )}
          {tab === "videos" && YOUTUBE_VIDEOS.length > 0 && (
            <div className="sd-grid-3">{YOUTUBE_VIDEOS.map((id) => <iframe key={id} width="100%" height="210" src={`${YT_EMBED}${id}`} allowFullScreen />)}</div>
          )}
          {mediaView === "shorts" && YOUTUBE_SHORTS.length > 0 && (
            <section className="sd-card sd-card-accent">
              <div className="sd-card-top">
                <h2 className="sd-h2">📱 Fun Shorts Feed ({shortIndex + 1} / {YOUTUBE_SHORTS.length})</h2>
                <span className="sd-pill">Scroll Bonus: ${scrollEarnings.toFixed(2)}</span>
              </div>
              <div style={{ maxWidth: "360px", margin: "0 auto", width: "100%" }}>
                <iframe key={YOUTUBE_SHORTS[shortIndex]} width="100%" height="620" src={`${YT_EMBED}${YOUTUBE_SHORTS[shortIndex]}?autoplay=1&rel=0&modestbranding=1`} style={{ borderRadius: "14px", border: "1px solid #272B3A" }} allow="autoplay; encrypted-media" allowFullScreen />
                <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
                  <button onClick={prevShort} className="sd-tab" style={{ flex: 1 }}>⬆ წინა</button>
                  <button onClick={nextShort} className="sd-btn-primary" style={{ flex: 2 }}>⬇ შემდეგი (+$0.05)</button>
                </div>
              </div>
            </section>
          )}
          {mediaView === "videos" && YOUTUBE_VIDEOS.length > 0 && (
            <section>
              <h2 className="sd-h2">🎬 ვიდეო გალერეა</h2>
              <div className="sd-grid-3">
                {YOUTUBE_VIDEOS.map((vid) => (
                  <div key={vid} className="sd-card">
                    <iframe width="100%" height="210" src={`${YT_EMBED}${vid}?rel=0&modestbranding=1`} style={{ borderRadius: "10px", border: "none" }} allow="encrypted-media" allowFullScreen />
                  </div>
                ))}
              </div>
            </section>
          )}', $mainReplace)

$raw | Set-Clipboard
Write-Host "წარმატებით განახლდა ($($raw.Length) სიმბოლო)! ახლა ჩასვით App.tsx-ში (Ctrl+V)!" -ForegroundColor Green
