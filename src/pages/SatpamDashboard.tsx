import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { mockOfficers, mockCCTV, complexStats } from '../data/mockData'
import IncidentDetailModal from '../components/IncidentDetailModal'
import type { Incident, IncidentStatus } from '../types'

function formatRelative(date: Date): string {
  const diff = Date.now() - date.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Baru saja'
  if (mins < 60) return `${mins} menit lalu`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs} jam lalu`
  return `${Math.floor(hrs / 24)} hari lalu`
}

const statusConfig: Record<IncidentStatus, { label: string; bg: string; text: string; glow: string }> = {
  aktif: { label: 'Aktif', bg: 'bg-red-500/10', text: 'text-red-500', glow: 'status-glow-red' },
  ditangani: { label: 'Ditangani', bg: 'bg-yellow-500/10', text: 'text-yellow-600', glow: 'status-glow-yellow' },
  selesai: { label: 'Selesai', bg: 'bg-emerald-500/10', text: 'text-emerald-600', glow: 'status-glow-green' },
}

export default function SatpamDashboard() {
  const { currentUser, incidents, unreadCount, speakerActive, setSpeakerActive } = useApp()
  const navigate = useNavigate()
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)

  const activeIncidents = incidents.filter((i) => i.status === 'aktif')
  const pendingIncidents = incidents.filter((i) => i.status === 'ditangani')
  const onlineCCTV = mockCCTV.filter((c) => c.status === 'online').length
  const onlineOfficers = mockOfficers.filter((o) => o.status === 'bertugas').length

  return (
    <div className="pb-24 max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-8">
      {/* Header Banner */}
      <div className="mesh-gradient-hero rounded-3xl p-6 md:p-8 mb-6 relative overflow-hidden shadow-2xl">
        <div className="orb orb-blue w-64 h-64 -top-16 -right-16 animate-breathe" />
        <div className="orb orb-violet w-40 h-40 bottom-0 left-0 animate-breathe delay-300" />

        <div className="relative z-10 flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping-slow status-glow-green" />
              <span className="text-emerald-300 text-xs font-bold uppercase tracking-widest">Petugas Keamanan Bertugas</span>
            </div>
            <h1 className="text-white text-2xl md:text-4xl font-black">{currentUser?.name}</h1>
            <p className="text-blue-200/60 text-xs md:text-sm mt-1 font-medium">Satpam Pos Utama · {currentUser?.unitNo}</p>
          </div>
          <button
            onClick={() => navigate('/notifications')}
            className="relative w-11 h-11 bg-white/20 border-2 border-[#1a2536] rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all shadow-[2px_2px_0px_#1a2536]"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#2b6cb0] rounded-full text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Quick stats row */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { val: activeIncidents.length, label: 'Kejadian Aktif', color: activeIncidents.length > 0 ? 'text-[#ffc5c2]' : 'text-white' },
            { val: pendingIncidents.length, label: 'Dalam Proses', color: 'text-yellow-300' },
            { val: onlineOfficers, label: 'Satpam On-Duty', color: 'text-emerald-300' },
            { val: onlineCCTV, label: 'CCTV AI Online', color: 'text-blue-200' },
          ].map((s) => (
            <div key={s.label} className="bg-white/20 rounded-2xl p-4 text-center hover-lift border-2 border-[#1a2536] shadow-[2px_2px_0px_#1a2536]">
              <p className={`text-2xl font-black ${s.color}`}>{s.val}</p>
              <p className="text-white/90 text-xs font-medium mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Section (7 cols): Active Alerts & Quick Actions & Reports */}
        <div className="lg:col-span-7 space-y-6">

          {/* Active incidents alert */}
          {activeIncidents.length > 0 && (
            <div className="glass-card-solid rounded-3xl p-5 border-l-4 border-red-500 shadow-xl status-glow-red animate-fade-in">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping-slow" />
                <p className="font-extrabold text-red-600 text-sm">{activeIncidents.length} Kejadian Aktif Perlu Respon</p>
              </div>
              {activeIncidents.map((inc) => (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className="glass-card rounded-2xl p-4 mb-2 last:mb-0 cursor-pointer press-effect hover-lift transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0 pr-2">
                      <p className="font-extrabold text-sm text-[#1a2536] truncate">{inc.reporterAddress}</p>
                      <p className="text-xs text-[#475569] mt-0.5 truncate">{inc.description}</p>
                      <p className="text-xs text-[#2b6cb0] font-semibold mt-1">{formatRelative(inc.timestamp)}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/map') }}
                      className="px-3.5 py-2 bg-[#2b6cb0] border-2 border-[#1a2536] text-white text-xs font-bold rounded-xl press-effect shadow-[2px_2px_0px_#1a2536] flex-shrink-0"
                    >
                      Navigasi Peta →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick actions */}
          <div className="glass-card-solid rounded-3xl p-6 border border-white/60 shadow-xl">
            <h2 className="text-sm font-extrabold text-blue-950 mb-4 uppercase tracking-wider">Aksi Cepat Satpam</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'SEMUA LAPORAN', path: '/incidents', badgeStyle: 'icon-badge-yellow',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg> },
                { label: 'MONITOR CCTV', path: '/cctv', badgeStyle: 'icon-badge-cyan',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg> },
                { label: 'PETA KOMPLEK', path: '/map', badgeStyle: 'icon-badge-emerald',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg> },
                { label: 'LAPOR POLISI', path: '/lapor-polisi', badgeStyle: 'icon-badge-red',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg> },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => navigate(a.path)}
                  className="card-blob-style p-4 flex flex-col items-center justify-center text-center press-effect transition-all gap-2"
                >
                  <div className="card-blob-shape-tr" />
                  <div className="card-blob-shape-br" />

                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${a.badgeStyle}`}>
                    {a.icon}
                  </div>

                  <span className="text-xs font-black text-[#1a2536] z-10 leading-tight uppercase tracking-wider">
                    {a.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent incidents list */}
          <div className="glass-card-solid rounded-3xl p-6 border border-white/60 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-extrabold text-[#1a2536] uppercase tracking-wider">Laporan Masuk Terbaru</h2>
              <button onClick={() => navigate('/incidents')} className="text-xs text-[#2b6cb0] font-bold hover:text-[#1d4ed8] transition-colors">Semua</button>
            </div>
            <div className="space-y-3">
              {incidents.slice(0, 4).map((inc, idx) => {
                const sc = statusConfig[inc.status]
                return (
                  <div
                    key={inc.id}
                    onClick={() => setSelectedIncident(inc)}
                    className={`glass-card rounded-2xl p-4 cursor-pointer press-effect hover-lift transition-all animate-slide-in-up ${
                      inc.status === 'aktif' ? 'border-l-4 border-[#2b6cb0]' : ''
                    }`}
                    style={{ animationDelay: `${idx * 0.08}s` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        inc.status === 'aktif' ? 'bg-[#2b6cb0]/10' : inc.status === 'ditangani' ? 'bg-yellow-500/10' : 'bg-emerald-500/10'
                      }`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={`w-5 h-5 ${inc.status === 'aktif' ? 'text-[#2b6cb0]' : inc.status === 'ditangani' ? 'text-yellow-600' : 'text-emerald-600'}`}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-sm text-[#1a2536] truncate">{inc.reporterAddress}</p>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ml-2 ${sc.bg} ${sc.text}`}>
                            {sc.label}
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] mt-0.5 truncate">{inc.description}</p>
                        <p className="text-xs text-[#2b6cb0]/70 mt-1">{formatRelative(inc.timestamp)}</p>
                      </div>
                    </div>
                    {inc.status === 'aktif' && (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={(e) => { e.stopPropagation(); navigate('/map') }}
                          className="flex-1 py-2 bg-[#546e8a] border-2 border-[#1a2536] text-white text-xs font-bold rounded-xl press-effect shadow-[2px_2px_0px_#1a2536]"
                        >
                          Navigasi Peta
                        </button>
                        <button className="flex-1 py-2 bg-[#319795]/10 border-2 border-[#1a2536] text-[#319795] text-xs font-bold rounded-xl press-effect hover:bg-[#319795]/20 transition-all shadow-[2px_2px_0px_#1a2536]">
                          Tangani Sekarang
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Section (5 cols): Speaker Control & Stats */}
        <div className="lg:col-span-5 space-y-6">

          {/* Speaker control */}
          <div className={`glass-card-solid rounded-3xl p-6 shadow-xl transition-all ${
            speakerActive ? 'border-l-4 border-[#2b6cb0]' : ''
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                  speakerActive ? 'bg-[#2b6cb0] border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536]' : 'bg-[#edf2f7] border-2 border-[#cbd5e1]'
                }`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={`w-6 h-6 ${speakerActive ? 'text-white' : 'text-[#475569]'}`}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 000-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
                <div>
                  <p className="font-extrabold text-[#1a2536] text-base">Speaker / Toa Komplek</p>
                  <p className={`text-xs mt-0.5 ${speakerActive ? 'text-[#2b6cb0] font-bold' : 'text-[#475569]'}`}>
                    {speakerActive ? '● Sedang aktif — pengumuman darurat' : 'Sistem speaker standby'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSpeakerActive(!speakerActive)}
                className={`w-14 h-7 rounded-full transition-all duration-300 relative ${
                  speakerActive ? 'bg-[#2b6cb0] border-2 border-[#1a2536]' : 'bg-gray-200 border-2 border-gray-300'
                }`}
              >
                <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${
                  speakerActive ? 'left-6' : 'left-0.5'
                }`} />
              </button>
            </div>
          </div>

          {/* Stats summary */}
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <div className="mesh-gradient-hero p-6">
              <div className="orb orb-cyan w-28 h-28 -top-8 -right-8 animate-breathe" style={{position: 'absolute'}} />
              <p className="text-blue-200/70 text-xs font-extrabold mb-4 uppercase tracking-wider relative z-10">Statistik Operasional Pos</p>
              <div className="grid grid-cols-2 gap-3 relative z-10">
                {[
                  { val: incidents.filter((i) => i.status === 'selesai').length, label: 'Laporan Selesai' },
                  { val: complexStats.activeCCTV, label: 'CCTV Aktif' },
                  { val: onlineOfficers, label: 'Petugas Bertugas' },
                  { val: `${complexStats.satisfactionRate}%`, label: 'Kepuasan Warga' },
                ].map((s) => (
                  <div key={s.label} className="bg-white/20 rounded-2xl p-4 border-2 border-[#1a2536] shadow-[2px_2px_0px_#1a2536]">
                    <p className="text-white text-2xl font-black">{s.val}</p>
                    <p className="text-white/80 text-xs mt-0.5 font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      <IncidentDetailModal
        incident={selectedIncident}
        onClose={() => setSelectedIncident(null)}
      />
    </div>
  )
}

