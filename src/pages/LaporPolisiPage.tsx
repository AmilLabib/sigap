import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useApp } from '../context/AppContext'
import type { IncidentType } from '../types'

const crimeTypes: { type: IncidentType; label: string; desc: string }[] = [
  { type: 'maling', label: 'Pencurian / Maling', desc: 'Tindak pencurian, perampokan, atau percobaan pembobolan' },
  { type: 'kerusuhan', label: 'Kerusuhan / Perkelahian', desc: 'Perselisihan, perkelahian, atau ancaman kekerasan' },
  { type: 'kebakaran', label: 'Kebakaran', desc: 'Kebakaran properti atau potensi bahaya api' },
  { type: 'mencurigakan', label: 'Orang Mencurigakan', desc: 'Pergerakan mencurigakan, tidak dikenal, atau mengancam' },
  { type: 'lainnya', label: 'Lainnya', desc: 'Kejadian lain yang membutuhkan perhatian kepolisian' },
]

type Step = 'form' | 'confirm' | 'sending' | 'sent'

export default function LaporPolisiPage() {
  const { currentUser, incidents, addIncident } = useApp()
  const [step, setStep] = useState<Step>('form')
  const [crimeType, setCrimeType] = useState<IncidentType>('maling')
  const [location, setLocation] = useState(currentUser?.address || '')
  const [description, setDescription] = useState('')
  const [suspectDesc, setSuspectDesc] = useState('')
  const [priority, setPriority] = useState<'rendah' | 'sedang' | 'tinggi'>('sedang')

  const activeIncidents = incidents.filter((i) => i.status === 'aktif')

  const handleSubmit = () => {
    setStep('confirm')
  }

  const handleConfirm = () => {
    setStep('sending')
    setTimeout(() => {
      addIncident({
        reportedBy: currentUser?.name || '',
        reporterAddress: location,
        type: crimeType,
        status: 'aktif',
        location: { lat: -6.9667, lng: 110.4167, label: location },
        description: `[LAPORAN SATPAM] ${description}${suspectDesc ? ` | Deskripsi tersangka: ${suspectDesc}` : ''}`,
        isEmergency: priority === 'tinggi',
      })
      setStep('sent')
    }, 2000)
  }

  const crimeInfo = crimeTypes.find((c) => c.type === crimeType)!

  return (
    <div className="pb-24 max-w-5xl mx-auto">
      <TopBar title="Lapor ke Kepolisian (Khusus Satpam)" showBack />

      {/* Main Container */}
      <div className="px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        
        {/* Satpam badge */}
        <div className="glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-2xl px-5 py-4 flex items-center gap-4 border-l-4 border-blue-500 shadow-lg">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={1.8} className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
          </div>
          <div>
            <p className="text-xs font-black text-blue-700 md:text-blue-400 uppercase tracking-wider">Integrasi Laporan Polsek</p>
            <p className="text-xs text-gray-500 md:text-slate-400 mt-0.5">Laporan resmi terhubung ke Polsek Semarang Tengah secara langsung</p>
          </div>
        </div>

        {/* Active incidents to reference */}
        {activeIncidents.length > 0 && (
          <div className="glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-3xl p-5 border-l-4 border-red-500 shadow-xl">
            <p className="text-xs font-extrabold text-red-600 md:text-red-400 uppercase tracking-wider mb-3">Pilih Kejadian Aktif Sebagai Referensi Laporan:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeIncidents.map((inc) => (
                <button
                  key={inc.id}
                  onClick={() => {
                    setLocation(inc.location.label)
                    setDescription(inc.description)
                  }}
                  className="text-left p-3.5 glass-card md:bg-slate-900/80 md:border-slate-700 rounded-2xl press-effect hover-lift transition-all border border-blue-100"
                >
                  <p className="text-xs font-extrabold text-blue-950 md:text-white truncate">{inc.reporterAddress}</p>
                  <p className="text-xs text-gray-500 md:text-slate-400 mt-0.5 truncate">{inc.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'form' && (
          <div className="glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-3xl p-6 md:p-8 space-y-6 border border-white/60 shadow-xl">
            {/* Crime type */}
            <div>
              <label className="block text-xs font-extrabold text-blue-600 md:text-cyan-400 mb-3 uppercase tracking-wider">Jenis Kejahatan / Kejadian *</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {crimeTypes.map((c) => (
                  <button
                    key={c.type}
                    onClick={() => setCrimeType(c.type)}
                    className={`flex items-start gap-3 p-4 rounded-2xl transition-all duration-300 text-left ${
                      crimeType === c.type
                        ? 'glass-card md:bg-slate-900 border-2 border-blue-400/50 glow-blue'
                        : 'glass-card md:bg-slate-900/50 border-2 border-transparent hover:border-blue-200/50'
                    }`}
                  >
                    <div className="flex-1">
                      <p className="font-extrabold text-sm text-blue-950 md:text-white">{c.label}</p>
                      <p className="text-xs text-gray-500 md:text-slate-400 mt-0.5 leading-relaxed">{c.desc}</p>
                    </div>
                    {crimeType === c.type && (
                      <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-300/40">
                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="w-3 h-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Split Form Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Location */}
              <div>
                <label className="block text-xs font-extrabold text-blue-600 md:text-cyan-400 mb-2 uppercase tracking-wider">Lokasi Kejadian *</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Jl. Subroto No. 14, Blok B..."
                  className="w-full glass-input md:bg-slate-900 md:text-white md:border-slate-700 rounded-2xl px-4 py-3.5 text-sm"
                />
              </div>

              {/* Priority */}
              <div>
                <label className="block text-xs font-extrabold text-blue-600 md:text-cyan-400 mb-2 uppercase tracking-wider">Tingkat Prioritas</label>
                <div className="flex gap-2">
                  {(['rendah', 'sedang', 'tinggi'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className={`flex-1 py-3 rounded-2xl text-xs font-extrabold transition-all duration-300 capitalize ${
                        priority === p
                          ? p === 'tinggi' ? 'bg-red-500/10 text-red-500 border-2 border-red-400/40 status-glow-red' :
                            p === 'sedang' ? 'bg-yellow-500/10 text-yellow-600 border-2 border-yellow-400/40 status-glow-yellow' :
                            'bg-emerald-500/10 text-emerald-600 border-2 border-emerald-400/40 status-glow-green'
                          : 'glass-card md:bg-slate-900 md:text-slate-400 text-gray-500 border-2 border-transparent'
                      }`}
                    >
                      {p === 'tinggi' ? 'Tinggi' : p === 'sedang' ? 'Sedang' : 'Rendah'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-extrabold text-blue-600 md:text-cyan-400 mb-2 uppercase tracking-wider">Kronologi Kejadian Lengkap *</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Jelaskan kronologi kejadian secara detail..."
                rows={3}
                className="w-full glass-input md:bg-slate-900 md:text-white md:border-slate-700 rounded-2xl px-4 py-3.5 text-sm resize-none"
              />
            </div>

            {/* Suspect description */}
            <div>
              <label className="block text-xs font-extrabold text-blue-600 md:text-cyan-400 mb-2 uppercase tracking-wider">Deskripsi Tersangka (jika ada)</label>
              <textarea
                value={suspectDesc}
                onChange={(e) => setSuspectDesc(e.target.value)}
                placeholder="Ciri-ciri fisik, kendaraan, pakaian, dll..."
                rows={2}
                className="w-full glass-input md:bg-slate-900 md:text-white md:border-slate-700 rounded-2xl px-4 py-3.5 text-sm resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!location || !description}
              className="w-full py-4 bg-gradient-to-r from-blue-700 to-blue-600 text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl disabled:opacity-40 press-effect hover:from-blue-600 hover:to-blue-500 transition-all shadow-2xl shadow-blue-300/30 shimmer-btn relative overflow-hidden"
            >
              Lanjut ke Konfirmasi Laporan →
            </button>
          </div>
        )}

        {step === 'confirm' && (
          <div className="glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-3xl p-6 md:p-8 border border-white/60 shadow-xl space-y-6">
            <div className="glass-card md:bg-slate-900/90 rounded-2xl p-6 border-l-4 border-amber-500">
              <h3 className="font-black text-amber-800 md:text-amber-400 text-base mb-4">Konfirmasi Kirim Laporan ke Kepolisian</h3>
              <div className="space-y-3">
                {[
                  { label: 'Jenis Kejahatan', value: crimeInfo.label },
                  { label: 'Lokasi Kejadian', value: location },
                  { label: 'Kronologi Detail', value: description },
                  { label: 'Prioritas Penanganan', value: priority.toUpperCase() },
                  { label: 'Petugas Pelapor', value: (currentUser?.name || 'Satpam') + ' (Satpam Terverifikasi)' },
                ].map((r) => (
                  <div key={r.label} className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                    <span className="text-xs text-amber-600/70 md:text-amber-400/70 font-extrabold md:w-36 flex-shrink-0 uppercase">{r.label}</span>
                    <span className="text-xs text-amber-950 md:text-white font-bold flex-1">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep('form')} className="flex-1 py-4 glass-card md:bg-slate-900 md:text-slate-300 text-gray-600 font-extrabold rounded-2xl">
                ← Edit Laporan
              </button>
              <button onClick={handleConfirm} className="flex-1 py-4 bg-gradient-to-r from-blue-700 to-blue-600 text-white font-black uppercase text-xs tracking-wider rounded-2xl press-effect shadow-xl shadow-blue-300/30">
                Kirim Resmi ke Polisi
              </button>
            </div>
          </div>
        )}

        {step === 'sending' && (
          <div className="flex flex-col items-center justify-center py-20 px-6 glass-card-solid md:bg-slate-800/80 rounded-3xl">
            <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-ping-slow glow-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={1.5} className="w-10 h-10"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </div>
            <h3 className="text-xl font-black text-blue-950 md:text-white mb-2">Mengirim Laporan Resmi...</h3>
            <p className="text-blue-500 md:text-cyan-400 text-sm text-center">Menghubungi Polsek Semarang Tengah</p>
          </div>
        )}

        {step === 'sent' && (
          <div className="flex flex-col items-center justify-center py-16 px-6 glass-card-solid md:bg-slate-800/80 rounded-3xl">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 status-glow-green">
              <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2.5} className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-blue-950 md:text-white mb-2">Laporan Berhasil Terkirim!</h3>
            <p className="text-blue-500 md:text-slate-300 text-sm text-center mb-2">
              Laporan telah resmi terdaftar di Polsek Semarang Tengah.
            </p>
            <div className="glass-card md:bg-slate-900 rounded-2xl px-6 py-4 mt-2 text-center glow-blue border md:border-slate-700">
              <p className="text-xs text-blue-500 md:text-cyan-400 font-extrabold uppercase tracking-wider">No. Referensi Polsek</p>
              <p className="text-blue-900 md:text-white font-black text-xl mt-1">#{`RPT-${Date.now().toString().slice(-6)}`}</p>
            </div>
            <p className="text-gray-400 md:text-slate-400 text-xs mt-4 text-center">Petugas Polsek akan merespons lokasi dalam ~15 menit</p>

            <button
              onClick={() => setStep('form')}
              className="mt-6 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-extrabold rounded-2xl press-effect shadow-lg shadow-blue-300/30"
            >
              Buat Laporan Baru
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

