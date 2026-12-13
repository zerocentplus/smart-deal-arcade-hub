* { box-sizing: border-box; margin: 0; padding: 0; }
body { background-color: #0B0E14; color: #F1F5F9; font-family: system-ui, -apple-system, sans-serif; line-height: 1.5; }
a { text-decoration: none; color: inherit; }
button { cursor: pointer; font-family: inherit; border: none; }

.min-h-screen { min-height: 100vh; }
.bg-\[\#0B0E14\] { background-color: #0B0E14; }
.bg-\[\#0F131C\]\/90 { background-color: #0F131C; }
.bg-\[\#121722\] { background-color: #121722; }
.bg-\[\#090C12\] { background-color: #090C12; }
.text-slate-100, .text-white { color: #FFFFFF; }
.text-slate-300 { color: #CBD5E1; }
.text-slate-400 { color: #94A3B8; }
.text-slate-500 { color: #64748B; }
.text-slate-950 { color: #020617; }
.text-emerald-400 { color: #34D399; }
.text-amber-300 { color: #FCD34D; }
.text-amber-400 { color: #FBBF24; }
.text-yellow-300, .text-yellow-400 { color: #FDE047; }
.text-cyan-300, .text-cyan-400 { color: #22D3EE; }
.text-purple-400 { color: #C084FC; }
.text-rose-400 { color: #FB7185; }

.bg-emerald-500, .bg-emerald-400 { background-color: #10B981; }
.bg-amber-400 { background-color: #FBBF24; }
.bg-purple-500 { background-color: #A855F7; }
.bg-cyan-400 { background-color: #22D3EE; }
.bg-rose-500 { background-color: #F43F5E; }
.bg-slate-800 { background-color: #1E293B; }
.bg-amber-400\/15, .bg-amber-500\/20 { background-color: rgba(245, 158, 11, 0.15); }
.bg-yellow-500\/20 { background-color: rgba(234, 179, 8, 0.15); }
.bg-cyan-500\/20, .bg-cyan-500\/10 { background-color: rgba(6, 182, 212, 0.15); }
.bg-emerald-500\/20 { background-color: rgba(16, 185, 129, 0.15); }

.border { border: 1px solid #1E293B; }
.border-b { border-bottom: 1px solid #1E293B; }
.border-t { border-top: 1px solid #1E293B; }
.border-slate-800 { border-color: #1E293B; }
.border-slate-700 { border-color: #334155; }
.border-amber-400\/50, .border-amber-400\/40 { border-color: rgba(251, 191, 36, 0.4); }
.border-yellow-400\/50 { border-color: rgba(250, 204, 21, 0.4); }
.border-cyan-400\/50, .border-cyan-500\/20 { border-color: rgba(34, 211, 238, 0.4); }
.border-purple-500\/40 { border-color: rgba(168, 85, 247, 0.4); }

.max-w-6xl { max-width: 1152px; margin-left: auto; margin-right: auto; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
.py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
.p-1\.5 { padding: 0.375rem; }
.p-3 { padding: 0.75rem; }
.p-4 { padding: 1rem; }
.p-5 { padding: 1.25rem; }
.p-6 { padding: 1.5rem; }
.p-8 { padding: 2rem; }
.px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
.py-1\.5 { padding-top: 0.375rem; padding-bottom: 0.375rem; }
.py-2\.5 { padding-top: 0.625rem; padding-bottom: 0.625rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
.px-5 { padding-left: 1.25rem; padding-right: 1.25rem; }
.px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
.pt-5 { padding-top: 1.25rem; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-5 { margin-bottom: 1.25rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mt-1 { margin-top: 0.25rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-4 { margin-top: 1rem; }
.mt-6 { margin-top: 1.5rem; }

.flex { display: flex; }
.flex-col { flex-direction: column; }
.flex-wrap { flex-wrap: wrap; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.justify-center { justify-content: center; }
.gap-2 { gap: 0.5rem; }
.gap-3 { gap: 0.75rem; }
.gap-4 { gap: 1rem; }
.gap-6 { gap: 1.5rem; }
.space-y-2\.5 > * + * { margin-top: 0.625rem; }
.space-y-3 > * + * { margin-top: 0.75rem; }
.space-y-4 > * + * { margin-top: 1rem; }

.grid { display: grid; }
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (min-width: 640px) {
  .sm\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .lg\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .lg\:col-span-2 { grid-column: span 2 / span 2; }
  .lg\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.rounded-lg { border-radius: 0.5rem; }
.rounded-xl { border-radius: 0.75rem; }
.rounded-2xl { border-radius: 1rem; }
.rounded-full { border-radius: 9999px; }
.w-9 { width: 2.25rem; }
.h-9 { height: 2.25rem; }
.w-14 { width: 3.5rem; }
.h-14 { height: 3.5rem; }
.w-full { width: 100%; }
.h-72 { height: 18rem; }
.relative { position: relative; }
.absolute { position: absolute; }
.inset-0 { inset: 0; }
.-translate-x-1\/2 { transform: translateX(-50%); }
.-translate-y-1\/2 { transform: translateY(-50%); }
.overflow-hidden { overflow: hidden; }
.block { display: block; }
.text-center { text-align: center; }
.font-bold { font-weight: 700; }
.font-black { font-weight: 900; }
.text-xs { font-size: 0.75rem; }
.text-sm { font-size: 0.875rem; }
.text-base { font-size: 1rem; }
.text-lg { font-size: 1.125rem; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.text-3xl { font-size: 1.875rem; }
.uppercase { text-transform: uppercase; }
