import { useState } from 'react'
import { mockCCTV } from '../data/mockData'
import TopBar from '../components/TopBar'
import type { CCTVCamera } from '../types'

const cameraColors: Record<string, string> = {
  gate: 'from-blue-900 to-blue-700',
  'parking-a': 'from-slate-800 to-slate-600',
  'street-b': 'from-blue-800 to-indigo-700',
  garden: 'from-emerald-800 to-teal-700',
  'gate-back': 'from-gray-700 to-gray-600',
  'parking-c': 'from-slate-700 to-blue-800',
}

function CameraFeed({ cam }: { cam: CCTVCamera }) {
  return (
    <div className={`relative rounded-xl overflow-hidden aspect-video bg-gradient-to-br ${cameraColors[cam.thumbnail] || 'from-gray-800 to-gray-600'}`}>
      <div className="absolute inset-0 flex flex-col justify-between p-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${cam.status === 'online' ? 'bg-emerald-400 animate-ping-slow' : 'bg-red-400'}`} />
            <span className="text-white text-[10px] font-semibold bg-black/40 backdrop-blur-sm px-1.5 py-0.5 rounded-full">
              {cam.status === 'online' ? 'LIVE' : 'OFFLINE'}
            </span>
          </div>
          {cam.isAIEnabled && (
            <span className="text-[9px] font-bold text-yellow-300 bg-black/40 backdrop-blur-sm px-1.5 py-0.5 rounded-full">
              AI
            </span>
          )}
        </div>

        {cam.status === 'online' && (
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
          }} />
        )}

        {cam.status === 'offline' ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 opacity-30 mx-auto">
                <path d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <p className="text-white/30 text-[10px] font-semibold mt-1">Tidak Tersambung</p>
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        <div className="glass-dark rounded-lg px-2 py-1">
          <p className="text-white text-[10px] font-bold truncate">{cam.name}</p>
          <p className="text-white/50 text-[9px]">{new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
        </div>
      </div>
    </div>
  )
}

export default function CCTVPage() {
  const [fullscreen, setFullscreen] = useState<CCTVCamera | null>(null)
  const [filter, setFilter] = useState<'semua' | 'online' | 'ai'>('semua')

  const filtered = mockCCTV.filter((c) => {
    if (filter === 'online') return c.status === 'online'
    if (filter === 'ai') return c.isAIEnabled
    return true
  })

  const onlineCount = mockCCTV.filter((c) => c.status === 'online').length

  return (
    <div className="pb-24 max-w-7xl mx-auto">
      <TopBar
        title="Pantau CCTV AI Komplek"
        rightElement={
          <div className="flex items-center gap-1.5 glass-card md:bg-slate-800 md:text-white rounded-xl px-3 py-1.5 border md:border-slate-700">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping-slow status-glow-green" />
            <span className="text-emerald-600 md:text-emerald-400 text-xs font-bold">{onlineCount} Online</span>
          </div>
        }
      />

      {/* Main Container */}
      <div className="px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        {/* Filter Bar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {(['semua', 'online', 'ai'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                  filter === f
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30'
                    : 'glass-card-solid md:bg-slate-800 md:text-slate-300 text-blue-900 hover:bg-blue-50 md:hover:bg-slate-700'
                }`}
              >
                {f === 'semua' ? 'Semua Kamera' : f === 'online' ? 'Status Online' : 'AI Detection Active'}
              </button>
            ))}
          </div>

          <p className="text-xs font-bold text-slate-400 hidden md:block">
            Menampilkan {filtered.length} Kamera Keamanan Perumahan
          </p>
        </div>

        {/* Desktop Camera Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((cam, idx) => (
            <div key={cam.id} className={`glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-2xl p-3 flex flex-col justify-between hover-lift ${idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}>
              <button onClick={() => setFullscreen(cam)} className="w-full text-left">
                <CameraFeed cam={cam} />
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-extrabold text-blue-950 md:text-white truncate">{cam.name}</p>
                    <p className="text-xs text-gray-500 md:text-slate-400 truncate">{cam.location}</p>
                  </div>
                  <span className="text-[10px] font-bold text-blue-600 md:text-cyan-400 bg-blue-50 md:bg-cyan-500/10 px-2.5 py-1 rounded-lg border md:border-cyan-500/20">
                    Perbesar →
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* AI Detection Log */}
        <div className="glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-3xl p-6 shadow-xl border border-white/60">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-extrabold text-blue-950 md:text-white uppercase tracking-wider">Log Deteksi AI Terkini</h2>
            <span className="text-xs text-blue-500 md:text-cyan-400 font-semibold">Real-time Feed</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { cam: 'Gerbang Utama', event: 'Orang berjalan normal — tidak mencurigakan', time: '08:42', type: 'ok' },
              { cam: 'Parkir Blok A', event: 'Pergerakan kendaraan terdeteksi', time: '07:15', type: 'ok' },
              { cam: 'Taman Tengah', event: 'Pergerakan di luar jam normal terdeteksi', time: '02:14', type: 'warn' },
            ].map((log, i) => (
              <div key={i} className={`glass-card md:bg-slate-900/60 md:border-slate-700/80 rounded-2xl p-4 flex items-start gap-3 ${
                log.type === 'warn' ? 'border-l-4 border-yellow-500' : ''
              }`}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  log.type === 'warn' ? 'bg-yellow-500/10' : 'bg-blue-500/10'
                }`}>
                  {log.type === 'warn'
                    ? <svg viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    : <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-blue-950 md:text-white">{log.cam}</p>
                  <p className="text-xs text-gray-500 md:text-slate-400 mt-0.5 leading-relaxed">{log.event}</p>
                </div>
                <p className="text-xs text-gray-400 md:text-slate-500 font-semibold flex-shrink-0">{log.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen modal */}
      {fullscreen && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 glass-dark">
            <div>
              <p className="text-white font-bold text-sm">{fullscreen.name}</p>
              <p className="text-gray-400 text-xs">{fullscreen.location}</p>
            </div>
            <button onClick={() => setFullscreen(null)} className="w-8 h-8 glass rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className={`flex-1 bg-gradient-to-br ${cameraColors[fullscreen.thumbnail]} flex items-center justify-center relative`}>
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.1) 3px, rgba(255,255,255,0.1) 6px)',
            }} />
            <div className="relative z-10 text-center">
              {fullscreen.status === 'online' ? (
                <>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping-slow" />
                    <span className="text-white font-bold text-sm">LIVE</span>
                    {fullscreen.isAIEnabled && <span className="text-yellow-300 text-sm font-bold">· AI</span>}
                  </div>
                  <p className="text-white/40 text-xs">Siaran langsung</p>
                </>
              ) : (
                <p className="text-white/30 text-lg font-bold">OFFLINE</p>
              )}
            </div>
            <div className="absolute bottom-6 left-0 right-0 px-4">
              <div className="glass-dark rounded-xl px-4 py-2.5">
                <p className="text-white text-xs">{new Date().toLocaleString('id-ID')}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
