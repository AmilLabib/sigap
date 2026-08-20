import { useState } from 'react'
import { useApp } from '../context/AppContext'
import TopBar from '../components/TopBar'
import { mockOfficers } from '../data/mockData'

// Mock map positions for incidents and officers
const INCIDENTS_POSITIONS = [
  { id: 'inc1', x: 45, y: 30, label: 'Jl. Subroto No. 14', type: 'selesai' },
  { id: 'inc3', x: 30, y: 55, label: 'Jl. Mawar No. 3', type: 'ditangani' },
  { id: 'inc4', x: 65, y: 45, label: 'Jl. Anggrek No. 11', type: 'aktif' },
]

const OFFICER_POSITIONS = [
  { id: 'off1', x: 20, y: 80, name: 'Agus W.' },
  { id: 'off2', x: 70, y: 20, name: 'Dedi K.' },
]

const CCTV_POSITIONS = [
  { id: 'cam1', x: 15, y: 15, name: 'Gerbang Utama' },
  { id: 'cam2', x: 35, y: 65, name: 'Parkir A' },
  { id: 'cam3', x: 55, y: 30, name: 'Blok B' },
  { id: 'cam4', x: 75, y: 60, name: 'Taman' },
]

type MapLayer = 'kejadian' | 'satpam' | 'cctv'

export default function MapPage() {
  const { incidents } = useApp()
  const [layers, setLayers] = useState<MapLayer[]>(['kejadian', 'satpam', 'cctv'])
  const [selected, setSelected] = useState<string | null>(null)

  const toggleLayer = (l: MapLayer) => {
    setLayers((prev) =>
      prev.includes(l) ? prev.filter((x) => x !== l) : [...prev, l]
    )
  }

  const activeIncident = incidents.find((i) => i.status === 'aktif')

  return (
    <div className="pb-24 max-w-7xl mx-auto">
      <TopBar title="Peta Navigasi & Lokasi Komplek" />

      {/* Main Container */}
      <div className="px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        
        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Panel (4 cols): Toggles, Alerts & Officers */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Active alert banner */}
            {activeIncident && (
              <div className="glass-card-solid rounded-3xl p-4 flex items-center gap-3 border-l-4 border-red-500 shadow-xl status-glow-red">
                <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-red-600 uppercase tracking-wider">Kejadian Aktif</p>
                  <p className="text-xs text-red-900/70 truncate font-semibold">{activeIncident.location.label}</p>
                </div>
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping-slow" />
              </div>
            )}

            {/* Layer Toggles Box */}
            <div className="glass-card-solid md:bg-white md:border-2 md:border-[#1a2536] rounded-3xl p-5 shadow-xl">
              <p className="text-xs font-extrabold text-[#1a2536] uppercase tracking-wider mb-3">Filter Lapisan Peta</p>
              <div className="flex flex-wrap gap-2">
                {([
                  { key: 'kejadian', label: 'Kejadian (Marker)' },
                  { key: 'satpam', label: 'Petugas Satpam' },
                  { key: 'cctv', label: 'Kamera CCTV AI' },
                ] as { key: MapLayer; label: string }[]).map((l) => (
                  <button
                    key={l.key}
                    onClick={() => toggleLayer(l.key)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                      layers.includes(l.key)
                        ? 'bg-[#2b6cb0] border-2 border-[#1a2536] text-white shadow-[2px_2px_0px_#1a2536]'
                        : 'bg-white border-2 border-[#cbd5e1] text-[#475569] hover:border-[#1a2536]'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Officer list */}
            <div className="glass-card-solid md:bg-white md:border-2 md:border-[#1a2536] rounded-3xl p-5 shadow-xl">
              <h2 className="text-xs font-extrabold text-[#1a2536] uppercase tracking-wider mb-3">Satpam Bertugas On-Duty</h2>
              <div className="space-y-2">
                {mockOfficers.map((off) => (
                  <div key={off.id} className="glass-card rounded-2xl p-3 flex items-center gap-3 hover-lift transition-all">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-[1px_1px_0px_#1a2536] border border-[#1a2536] ${
                      off.status === 'bertugas' ? 'bg-[#319795]' :
                      off.status === 'istirahat' ? 'bg-[#4299e1]' :
                      'bg-gray-400'
                    }`}>
                      <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-extrabold text-xs text-[#1a2536] truncate">{off.name}</p>
                      <p className="text-[11px] text-[#475569] truncate">{off.location}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        off.status === 'bertugas' ? 'bg-[#319795]/10 text-[#319795]' :
                        off.status === 'istirahat' ? 'bg-[#4299e1]/10 text-[#4299e1]' :
                        'bg-gray-100 text-gray-500'
                      }`}>
                        {off.status === 'bertugas' ? 'Bertugas' : off.status === 'istirahat' ? 'Istirahat' : 'Offline'}
                      </span>
                      <a href={`tel:${off.phone}`} className="text-[11px] text-[#2b6cb0] font-bold hover:underline">Hubungi</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Panel (8 cols): Interactive Map Canvas */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl overflow-hidden glass-card-solid md:border-slate-700 shadow-2xl relative" style={{ height: '560px' }}>
              <div className="w-full h-full bg-[#f8fafc] relative border-2 border-[#1a2536]">
                
                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-25" style={{
                  backgroundImage: 'linear-gradient(rgba(62,50,43,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(62,50,43,0.12) 1px, transparent 1px)',
                  backgroundSize: '50px 50px',
                }} />

                {/* Roads */}
                <svg className="absolute inset-0 w-full h-full">
                  <rect x="0" y="47%" width="100%" height="6%" fill="#e2e8f0" rx="2" />
                  <rect x="47%" y="0" width="6%" height="100%" fill="#e2e8f0" rx="2" />
                  <rect x="0" y="72%" width="100%" height="4%" fill="#e2e8f0" opacity="0.6" />
                  <rect x="72%" y="0" width="4%" height="100%" fill="#e2e8f0" opacity="0.6" />
                  <text x="3%" y="45%" fill="#64748b" fontSize="11" fontWeight="bold" fontFamily="system-ui">Jl. Subroto (Utama)</text>
                  <text x="3%" y="70%" fill="#64748b" fontSize="11" fontWeight="bold" fontFamily="system-ui">Jl. Anggrek (Blok B)</text>
                </svg>

                {/* Building blocks */}
                {[
                  { x: 5, y: 5, w: 38, h: 38, label: 'Blok A (Perumahan Warga)' },
                  { x: 55, y: 5, w: 38, h: 38, label: 'Blok B (Perumahan Warga)' },
                  { x: 5, y: 55, w: 38, h: 38, label: 'Blok C (Perumahan Warga)' },
                  { x: 55, y: 55, w: 15, h: 15, label: 'Taman' },
                  { x: 78, y: 55, w: 15, h: 38, label: 'Blok D (Pos Satpam Utama)' },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="absolute bg-[#f0f4f8] border-2 border-[#1a2536] rounded-2xl flex items-center justify-center p-2 text-center shadow-[1px_1px_0px_#1a2536]"
                    style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
                  >
                    <span className="text-[#1a2536] text-xs font-black leading-tight">{b.label}</span>
                  </div>
                ))}

                {/* Incident markers */}
                {layers.includes('kejadian') && INCIDENTS_POSITIONS.map((pos) => (
                  <button
                    key={pos.id}
                    onClick={() => setSelected(selected === pos.id ? null : pos.id)}
                    className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer hover:scale-125 transition-transform"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  >
                    <div className="relative flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full border-2 border-white shadow-xl flex items-center justify-center ${
                        pos.type === 'aktif' ? 'bg-[#2b6cb0] animate-ping-slow' :
                        pos.type === 'ditangani' ? 'bg-[#4299e1]' : 'bg-[#319795]'
                      }`}>
                        <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M6 18h12" /></svg>
                      </div>
                      {selected === pos.id && (
                        <div className="absolute bottom-full mb-2 glass-card-solid rounded-2xl px-4 py-3 w-48 text-left z-20 animate-morph-in">
                          <p className="text-xs font-black text-[#1a2536] truncate">{pos.label}</p>
                          <p className={`text-xs font-bold mt-0.5 ${
                            pos.type === 'aktif' ? 'text-[#2b6cb0]' : pos.type === 'ditangani' ? 'text-yellow-600' : 'text-emerald-600'
                          }`}>
                            Laporan {pos.type === 'aktif' ? 'Aktif Darurat' : pos.type === 'ditangani' ? 'Sedang Ditangani' : 'Telah Selesai'}
                          </p>
                        </div>
                      )}
                    </div>
                  </button>
                ))}

                {/* Officer markers */}
                {layers.includes('satpam') && OFFICER_POSITIONS.map((pos) => (
                  <button
                    key={pos.id}
                    onClick={() => setSelected(selected === pos.id ? null : pos.id)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-125 transition-transform"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  >
                    <div className="relative flex flex-col items-center">
                      <div className="w-9 h-9 bg-[#319795] rounded-full border-2 border-white shadow-xl flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="white" className="w-4.5 h-4.5"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" /></svg>
                      </div>
                      {selected === pos.id && (
                        <div className="absolute bottom-full mb-2 glass-card-solid rounded-2xl px-4 py-3 min-w-max text-left z-20 animate-morph-in">
                          <p className="text-xs font-black text-[#1a2536]">{pos.name}</p>
                          <p className="text-xs text-[#319795] font-bold">Patroli On-Duty</p>
                        </div>
                      )}
                    </div>
                  </button>
                ))}

                {/* CCTV markers */}
                {layers.includes('cctv') && CCTV_POSITIONS.map((pos) => (
                  <button
                    key={pos.id}
                    onClick={() => setSelected(selected === pos.id ? null : pos.id)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-125 transition-transform"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  >
                    <div className="relative">
                      <div className="w-8 h-8 bg-[#546e8a] rounded-xl border-2 border-white shadow-xl flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                      </div>
                      {selected === pos.id && (
                        <div className="absolute bottom-full mb-2 glass-card-solid rounded-2xl px-4 py-3 min-w-max text-left z-20 animate-morph-in">
                          <p className="text-xs font-black text-[#1a2536]">{pos.name}</p>
                          <p className="text-xs text-[#546e8a] font-bold">CCTV Stream Live · AI Active</p>
                        </div>
                      )}
                    </div>
                  </button>
                ))}

                {/* Compass */}
                <div className="absolute top-4 right-4 w-10 h-10 glass-card-solid md:bg-white md:text-[#2b6cb0] rounded-full flex items-center justify-center text-xs font-black">
                  U
                </div>

                {/* Scale */}
                <div className="absolute bottom-4 right-4 glass-card-solid md:bg-white md:text-[#1a2536] rounded-xl px-3 py-1.5">
                  <p className="text-xs font-extrabold">Skala ≈ 500m</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
