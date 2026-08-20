import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Siren } from 'lucide-react'
import { useApp } from '../context/AppContext'
import IncidentDetailModal from '../components/IncidentDetailModal'
import type { Incident, IncidentType } from '../types'

type SOSStep = 'idle' | 'confirm' | 'pin' | 'sending' | 'sent'

export default function DashboardPage() {
  const { currentUser, unreadCount, incidents, addIncident, speakerActive, emergencyActive, setEmergencyActive, setSpeakerActive } = useApp()
  const navigate = useNavigate()
  const [sosStep, setSosStep] = useState<SOSStep>('idle')
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')
  const [selectedType, setSelectedType] = useState<IncidentType>('maling')
  const [description, setDescription] = useState('')
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)

  const activeIncidents = incidents.filter((i) => i.status === 'aktif')

  const handleSOS = () => setSosStep('confirm')

  const handleConfirm = () => { setSosStep('pin'); setPin(''); setPinError('') }

  const handlePinDigit = (d: string) => {
    if (pin.length < 4) setPin((p) => p + d)
  }

  const handlePinDelete = () => setPin((p) => p.slice(0, -1))

  const handleSend = () => {
    if (pin !== currentUser?.pin) { setPinError('PIN salah'); setPin(''); return }
    setSosStep('sending')
    setTimeout(() => {
      addIncident({
        reportedBy: currentUser?.name || '',
        reporterAddress: currentUser?.address || '',
        type: selectedType,
        status: 'aktif',
        location: { lat: -6.9667, lng: 110.4167, label: currentUser?.address || '' },
        description: description || `Sinyal darurat dari ${currentUser?.address}`,
        isEmergency: true,
      })
      setSosStep('sent')
      setTimeout(() => setSosStep('idle'), 3000)
    }, 1500)
  }

  const cancelSOS = () => { setSosStep('idle'); setPin(''); setPinError(''); setDescription('') }

  const typeLabels: Record<IncidentType, string> = {
    maling: 'Maling',
    kerusuhan: 'Kerusuhan',
    kebakaran: 'Kebakaran',
    mencurigakan: 'Mencurigakan',
    lainnya: 'Lainnya',
  }

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 10) return 'Selamat Pagi'
    if (h < 15) return 'Selamat Siang'
    if (h < 18) return 'Selamat Sore'
    return 'Selamat Malam'
  }

  return (
    <div className="pb-24 max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-8">
      {/* Hero Header */}
      <div className="mesh-gradient-hero rounded-3xl p-6 md:p-8 mb-6 relative overflow-hidden shadow-2xl">
        {/* Decorative orbs */}
        <div className="orb orb-blue w-64 h-64 -top-16 -right-16 animate-breathe" />
        <div className="orb orb-cyan w-48 h-48 bottom-0 left-10 animate-breathe delay-300" />

        <div className="relative z-10 flex items-start justify-between">
          <div>
            <p className="text-blue-300/80 text-sm md:text-base font-medium">{greeting()},</p>
            <h1 className="text-white text-2xl md:text-4xl font-black leading-tight mt-1">{currentUser?.name}</h1>
            <p className="text-blue-200/60 text-xs md:text-sm mt-1 font-medium">{currentUser?.complex} · Unit {currentUser?.unitNo}</p>
          </div>
          <button
            onClick={() => navigate('/notifications')}
            className="relative w-11 h-11 bg-white/20 border-2 border-[#1a2536] rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all shadow-[2px_2px_0px_#1a2536]"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#2b6cb0] rounded-full text-white text-[10px] font-bold flex items-center justify-center shadow-sm animate-ping-slow">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: 2 Columns on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (8 cols on Desktop): SOS & Quick Actions */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* SOS Section Card */}
          <div className="glass-card-solid rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/60 shadow-xl">
            <div className="relative flex items-center justify-center flex-shrink-0">
              <div className="absolute w-44 h-44 bg-blue-500/10 rounded-full sos-ring-glow" />
              <div className="absolute w-36 h-36 bg-blue-400/10 rounded-full sos-ring-glow" style={{ animationDelay: '0.6s' }} />
              <button
                onClick={handleSOS}
                className="relative z-10 w-36 h-36 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 rounded-full shadow-2xl shadow-blue-500/40 flex flex-col items-center justify-center gap-1.5 press-effect hover:scale-105 transition-all duration-300 animate-glow-pulse cursor-pointer"
              >
                <Siren className="w-10 h-10 text-white animate-pulse" />
                <span className="text-white font-extrabold text-xs leading-none tracking-wider">LAPOR</span>
                <span className="text-white/70 font-bold text-[10px] leading-none">KEJADIAN</span>
              </button>
            </div>
            
            <div className="text-center md:text-left flex-1">
              <span className="text-blue-500 font-extrabold text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Tombol Darurat SOS
              </span>
              <h2 className="text-xl md:text-2xl font-black text-blue-950 mt-3">Butuh Bantuan Keamanan?</h2>
              <p className="text-blue-900/60 text-xs md:text-sm mt-1.5 leading-relaxed">
                Tekan tombol untuk mengirim sinyal darurat langsung ke seluruh warga, satpam bertugas, dan membunyikan speaker komplek.
              </p>
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="glass-card-solid rounded-3xl p-6 border border-white/60 shadow-xl">
            <h2 className="text-sm font-extrabold text-blue-950 mb-4 uppercase tracking-wider">Aksi Cepat</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                {
                  label: 'PANTAU CCTV', path: '/cctv', badgeStyle: 'icon-badge-cyan',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                },
                {
                  label: 'HUBUNGI SATPAM', path: '/satpam-contact', badgeStyle: 'icon-badge-cyan',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                },
                {
                  label: 'RIWAYAT LAPORAN', path: '/incidents', badgeStyle: 'icon-badge-cyan',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                },
                {
                  label: 'PETA KOMPLEK', path: '/map', badgeStyle: 'icon-badge-cyan',
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                },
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

                  <span className="text-xs font-extrabold text-[#1a2536] z-10 leading-tight uppercase tracking-wider">
                    {a.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols on Desktop): Active Alerts & Recent Activity */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Active incident banner */}
          {activeIncidents.length > 0 && (
            <div className="glass-card-solid rounded-3xl p-5 border-l-4 border-red-500 shadow-xl status-glow-red animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-red-500 font-black text-lg">!</span>
                </div>
                <div className="flex-1">
                  <p className="font-extrabold text-red-600 text-sm">Kejadian Aktif di Komplek</p>
                  <p className="text-red-900/70 text-xs mt-1 leading-relaxed">
                    {activeIncidents[0].reporterAddress} — {activeIncidents[0].description}
                  </p>
                  <button
                    onClick={() => navigate('/incidents')}
                    className="mt-3 text-xs text-red-600 font-extrabold hover:text-red-700 transition-colors flex items-center gap-1"
                  >
                    Lihat Detail Kejadian →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Emergency speaker toggle */}
          {emergencyActive && (
            <div className="glass-card-solid rounded-3xl p-5 border-l-4 border-red-500 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-red-600 text-sm">Speaker Komplek</p>
                  <p className="text-xs text-red-700/70 mt-0.5">{speakerActive ? 'Sedang aktif — pengumuman darurat' : 'Nonaktif'}</p>
                </div>
                <button
                  onClick={() => { setSpeakerActive(!speakerActive); if (speakerActive) setEmergencyActive(false) }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${speakerActive ? 'bg-red-500 text-white shadow-lg shadow-red-200' : 'bg-gray-100 text-gray-600'
                    }`}
                >
                  {speakerActive ? 'Matikan' : 'Aktifkan'}
                </button>
              </div>
            </div>
          )}

          {/* Recent activity */}
          <div className="glass-card-solid rounded-3xl p-6 border border-white/60 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-extrabold text-blue-950 uppercase tracking-wider">Aktivitas Terbaru</h2>
              <button onClick={() => navigate('/incidents')} className="text-xs text-blue-600 font-bold hover:text-blue-700 transition-colors">Lihat semua</button>
            </div>
            <div className="space-y-3">
              {incidents.slice(0, 3).map((inc, idx) => (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className="glass-card rounded-2xl p-4 cursor-pointer press-effect hover-lift transition-all animate-slide-in-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${inc.status === 'aktif' ? 'bg-red-500/10' : inc.status === 'ditangani' ? 'bg-yellow-500/10' : 'bg-emerald-500/10'
                      }`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={`w-5 h-5 ${inc.status === 'aktif' ? 'text-red-500' : inc.status === 'ditangani' ? 'text-yellow-500' : 'text-emerald-500'}`}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-sm text-[#1a2536] truncate">{inc.reporterAddress}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ml-2 ${inc.status === 'aktif' ? 'bg-[#2b6cb0]/10 text-[#2b6cb0] border border-[#2b6cb0]/20' :
                          inc.status === 'ditangani' ? 'bg-yellow-500/10 text-yellow-600' :
                            'bg-emerald-500/10 text-emerald-600'
                          }`}>
                          {inc.status === 'aktif' ? 'Aktif' : inc.status === 'ditangani' ? 'Ditangani' : 'Selesai'}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] mt-0.5 truncate">{inc.description}</p>
                      <p className="text-xs text-[#2b6cb0]/70 mt-1">{formatRelative(inc.timestamp)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* SOS Modal */}
      {sosStep !== 'idle' && (
        <div className="fixed inset-0 bg-[#1a2536]/40 z-50 flex items-end sm:items-center justify-center p-4 animate-fade-in" onClick={(e) => e.target === e.currentTarget && cancelSOS()}>
          <div className="w-full max-w-lg glass-card-solid rounded-3xl p-6 md:p-8 animate-morph-in">
            {sosStep === 'confirm' && (
              <>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-[#2b6cb0]/10 border-2 border-[#1a2536] shadow-[2px_2px_0px_#1a2536]">
                  <Siren className="w-9 h-9 text-[#2b6cb0] animate-pulse" />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-center text-[#1a2536] mb-2">Kirim Sinyal Darurat?</h3>
                <p className="text-center text-[#475569] text-sm mb-6">
                  Seluruh warga dan satpam akan diberitahu. Speaker komplek akan aktif otomatis.
                </p>

                {/* Type selector */}
                <div className="mb-6">
                  <p className="text-xs font-bold text-[#475569] mb-2 uppercase tracking-wider">Jenis Kejadian</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.keys(typeLabels) as IncidentType[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedType(t)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all duration-200 border-2 ${selectedType === t ? 'bg-[#2b6cb0]/10 text-[#2b6cb0] border-[#1a2536] shadow-[2px_2px_0px_#1a2536]' : 'bg-white border-[#cbd5e1] text-[#475569] hover:border-[#1a2536]'
                          }`}
                      >
                        {typeLabels[t]}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  placeholder="Deskripsi singkat kejadian (opsional)..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  className="w-full glass-input rounded-xl px-4 py-3 text-sm text-[#1a2536] placeholder-[#475569]/40 resize-none mb-6"
                />

                <div className="flex gap-3">
                  <button onClick={cancelSOS} className="flex-1 py-3.5 bg-[#edf2f7] border-2 border-[#1a2536] text-[#1a2536] font-bold rounded-xl hover:bg-[#e2e8f0] transition-all shadow-[2px_2px_0px_#1a2536]">
                    Batal
                  </button>
                  <button onClick={handleConfirm} className="flex-1 py-3.5 bg-[#2b6cb0] border-2 border-[#1a2536] text-white font-bold rounded-xl hover:bg-[#1d4ed8] press-effect shadow-[2px_2px_0px_#1a2536]">
                    Ya, Kirim Darurat →
                  </button>
                </div>
              </>
            )}

            {sosStep === 'pin' && (
              <>
                <h3 className="text-xl font-extrabold text-center text-[#1a2536] mb-1">Verifikasi PIN</h3>
                <p className="text-center text-[#475569] text-sm mb-5">Masukkan PIN 4 digit Anda</p>
                <div className="flex gap-3 justify-center mb-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${i < pin.length ? 'border-[#1a2536] bg-[#2b6cb0]/10 shadow-[2px_2px_0px_#1a2536]' : 'border-[#cbd5e1] bg-gray-50'
                      }`}>
                      {i < pin.length && <div className="w-3 h-3 bg-[#2b6cb0] border border-[#1a2536] rounded-full" />}
                    </div>
                  ))}
                </div>
                {pinError && <p className="text-red-600 text-xs text-center font-semibold mb-3">{pinError}</p>}
                <div className="grid grid-cols-3 gap-2 mb-4 max-w-xs mx-auto">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((d, i) => (
                    <button key={i}
                      onClick={() => d === '⌫' ? handlePinDelete() : d !== '' ? handlePinDigit(d) : undefined}
                      disabled={d === ''}
                      className={`h-12 rounded-xl font-bold text-lg press-effect transition-all ${d === '' ? 'invisible' : d === '⌫' ? 'bg-[#edf2f7] text-[#2b6cb0] border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536]' : 'bg-white text-[#1a2536] border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536] hover:bg-[#f0f4f8]'
                        }`}
                    >{d}</button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={cancelSOS} className="flex-1 py-3.5 bg-[#edf2f7] border-2 border-[#1a2536] text-[#1a2536] font-bold rounded-xl">Batal</button>
                  <button
                    onClick={handleSend}
                    disabled={pin.length < 4}
                    className="flex-1 py-3.5 bg-[#2b6cb0] border-2 border-[#1a2536] text-white font-bold rounded-xl disabled:opacity-40 press-effect shadow-[2px_2px_0px_#1a2536]"
                  >
                    Kirim →
                  </button>
                </div>
              </>
            )}

            {sosStep === 'sending' && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-ping-slow border border-red-500/20">
                  <Siren className="w-10 h-10 text-red-500" />
                </div>
                <h3 className="text-xl font-extrabold text-blue-950 mb-2">Mengirim Sinyal...</h3>
                <p className="text-blue-700/50 text-sm">Memberitahu seluruh warga & satpam</p>
              </div>
            )}

            {sosStep === 'sent' && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 status-glow-green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2.5} className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-extrabold text-blue-950 mb-2">Sinyal Terkirim!</h3>
                <p className="text-blue-700/50 text-sm">Warga dan satpam telah diberitahu. Speaker aktif.</p>
              </div>
            )}
          </div>
        </div>
      )}

      <IncidentDetailModal
        incident={selectedIncident}
        onClose={() => setSelectedIncident(null)}
      />
    </div>
  )
}

function formatRelative(date: Date): string {
  const diff = Date.now() - date.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Baru saja'
  if (mins < 60) return `${mins} menit lalu`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs} jam lalu`
  const days = Math.floor(hrs / 24)
  return `${days} hari lalu`
}
