import TopBar from '../components/TopBar'
import { mockOfficers } from '../data/mockData'

export default function SatpamContactPage() {
  return (
    <div className="pb-24 max-w-7xl mx-auto">
      <TopBar title="Hubungi Petugas Satpam & Kontak Darurat" showBack />

      {/* Main Container */}
      <div className="px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        
        {/* Emergency call CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          <div className="mesh-gradient-hero p-6 md:p-8">
            <div className="orb orb-cyan w-32 h-32 -top-10 -right-10 animate-breathe" style={{position: 'absolute'}} />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-300 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-400/30">
                  Respon Cepat 24 Jam
                </span>
                <h2 className="text-white text-2xl md:text-3xl font-black mt-2">Hubungi Pos Keamanan Utama</h2>
                <p className="text-blue-200/70 text-xs md:text-sm mt-1 max-w-md">
                  Pos satpam siaga 24 jam untuk patroli, pemantauan CCTV, dan penanganan darurat perumahan.
                </p>
              </div>

              <a
                href="tel:+628139876543"
                className="relative z-10 flex items-center gap-4 glass-card-solid rounded-2xl px-6 py-4 press-effect hover-lift transition-all flex-shrink-0"
              >
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="#2563eb" className="w-6 h-6">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-black text-blue-900 text-base">Telepon Pos Utama</p>
                  <p className="text-blue-600 font-bold text-xs">+62 813-9876-5432</p>
                </div>
                <div className="ml-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={2.5} className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Officers list */}
        <div>
          <h2 className="text-sm font-extrabold text-blue-950 md:text-white uppercase tracking-wider mb-4">Petugas Satpam Saat Ini</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockOfficers.map((off, idx) => (
              <div
                key={off.id}
                className="glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-3xl p-5 hover-lift transition-all animate-slide-in-up border border-white/60 flex flex-col justify-between"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div>
                  <div className="flex items-start gap-3.5 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-lg ${
                      off.status === 'bertugas' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-emerald-200/50' :
                      off.status === 'istirahat' ? 'bg-gradient-to-br from-yellow-400 to-amber-500 shadow-yellow-200/50' :
                      'bg-gray-400'
                    }`}>
                      <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-extrabold text-blue-950 md:text-white text-base truncate">{off.name}</p>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          off.status === 'bertugas' ? 'bg-emerald-500/10 text-emerald-600 md:text-emerald-400' :
                          off.status === 'istirahat' ? 'bg-yellow-500/10 text-yellow-600 md:text-yellow-400' :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {off.status === 'bertugas' ? '● Bertugas' : off.status === 'istirahat' ? 'Istirahat' : 'Offline'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 md:text-slate-400 mt-0.5 truncate">{off.location}</p>
                      <p className="text-xs text-blue-500/60 md:text-cyan-400/80 font-medium mt-0.5">{off.shift}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2.5 pt-2">
                  <a
                    href={`tel:${off.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 glass-card md:bg-slate-900 md:text-blue-400 rounded-xl text-xs font-bold text-blue-600 hover:bg-blue-50 md:hover:bg-slate-700 transition-all press-effect border border-blue-100 md:border-slate-700"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                    Telepon
                  </a>
                  <a
                    href={`https://wa.me/${off.phone.replace(/[^0-9]/g, '')}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-500/10 border border-emerald-200/50 md:border-emerald-500/30 rounded-xl text-xs font-bold text-emerald-600 md:text-emerald-400 hover:bg-emerald-500/20 transition-all press-effect"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency contacts */}
        <div>
          <h2 className="text-sm font-extrabold text-blue-950 md:text-white uppercase tracking-wider mb-4">Layanan Darurat Publik</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: 'Kepolisian (110)', number: '110', iconColor: 'text-blue-600 md:text-blue-400', bg: 'bg-blue-500/8 border-blue-200/50 md:bg-slate-800/80 md:border-slate-700',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg> },
              { label: 'Pemadam Kebakaran (113)', number: '113', iconColor: 'text-orange-600 md:text-orange-400', bg: 'bg-orange-500/8 border-orange-200/50 md:bg-slate-800/80 md:border-slate-700',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /></svg> },
              { label: 'Ambulans (118)', number: '118', iconColor: 'text-red-600 md:text-red-400', bg: 'bg-red-500/8 border-red-200/50 md:bg-slate-800/80 md:border-slate-700',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
              { label: 'SAR / Basarnas (115)', number: '115', iconColor: 'text-yellow-600 md:text-yellow-400', bg: 'bg-yellow-500/8 border-yellow-200/50 md:bg-slate-800/80 md:border-slate-700',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg> },
            ].map((c) => (
              <a
                key={c.label}
                href={`tel:${c.number}`}
                className={`flex items-center gap-3 ${c.bg} border rounded-2xl p-4 press-effect hover-lift transition-all ${c.iconColor}`}
              >
                <div className="w-10 h-10 glass-card-solid md:bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
                  {c.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-xs text-blue-950 md:text-white truncate">{c.label}</p>
                </div>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 opacity-40 flex-shrink-0">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

