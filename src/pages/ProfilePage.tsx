import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import TopBar from '../components/TopBar'

const roleLabel: Record<string, string> = {
  warga: 'Warga',
  satpam: 'Satpam',
}

const roleColor: Record<string, string> = {
  warga: 'bg-[#2b6cb0]/10 text-[#2b6cb0] border border-[#2b6cb0]/20',
  satpam: 'bg-[#319795]/10 text-[#319795] border border-[#319795]/20',
}

export default function ProfilePage() {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!currentUser) return null

  const menuItems = [
    {
      section: 'Akun',
      items: [
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>, label: 'Edit Profil', desc: 'Ubah nama, foto, dan kontak' },
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>, label: 'Ubah PIN', desc: 'Ganti PIN keamanan Anda' },
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>, label: 'Data Unit', desc: `Unit ${currentUser.unitNo} · ${currentUser.complex}` },
      ],
    },
    {
      section: 'Keamanan',
      items: [
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>, label: 'Pengaturan Notifikasi', desc: 'Atur jenis notifikasi yang diterima' },
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>, label: 'Riwayat Laporan Saya', desc: 'Lihat semua laporan yang pernah dikirim', action: () => navigate('/incidents') },
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>, label: 'Kontak Satpam', desc: 'Hubungi petugas keamanan', action: () => navigate('/satpam-contact') },
      ],
    },
    {
      section: 'Aplikasi',
      items: [
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>, label: 'Bantuan & FAQ', desc: 'Panduan penggunaan aplikasi' },
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>, label: 'Beri Rating', desc: 'Nilai pengalaman Anda' },
        { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#2b6cb0]"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, label: 'Tentang Sigap', desc: 'Versi 2.1.0 · sigap.id' },
      ],
    },
  ]

  return (
    <div className="pb-24 max-w-7xl mx-auto">
      <TopBar title="Profil Pengguna" />

      {/* Main Container */}
      <div className="px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        
        {/* Profile Header Card */}
        <div className="mesh-gradient-hero rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
          <div className="orb orb-blue w-48 h-48 -bottom-10 -right-10 animate-breathe" />
          <div className="orb orb-violet w-32 h-32 top-0 left-10 animate-breathe delay-300" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-[#2b6cb0] border-2 border-[#1a2536] rounded-3xl flex items-center justify-center text-white font-black text-3xl shadow-[2px_2px_0px_#1a2536]">
                {currentUser.avatar}
              </div>
              <div>
                <h2 className="text-white text-2xl md:text-3xl font-black">{currentUser.name}</h2>
                <p className="text-blue-100/70 text-sm mt-1 font-medium">{currentUser.phone}</p>
                <div className="mt-2.5 flex items-center gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${roleColor[currentUser.role]}`}>
                    {roleLabel[currentUser.role]}
                  </span>
                  <span className="text-xs text-blue-100/60 font-semibold">Unit {currentUser.unitNo}</span>
                </div>
              </div>
            </div>

            {/* Address badge */}
            <div className="glass rounded-2xl p-4 border border-[#1a2536]/20 flex items-center justify-between gap-4">
              <div>
                <p className="text-blue-100/60 text-xs font-extrabold uppercase tracking-wider">Alamat Terdaftar</p>
                <p className="text-white text-sm font-bold mt-0.5">{currentUser.address}</p>
              </div>
              <span className="text-xs bg-[#319795] text-white font-bold px-3 py-1 rounded-full border border-[#1a2536]/30">
                Terverifikasi
              </span>
            </div>
          </div>
        </div>

        {/* Menu Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((section) => (
            <div key={section.section} className="glass-card-solid rounded-3xl p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-extrabold text-[#1a2536] uppercase tracking-wider mb-4">{section.section}</p>
                <div className="space-y-2">
                  {section.items.map((item) => (
                    <button
                      key={item.label}
                      onClick={item.action}
                      className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl glass-card hover:bg-blue-50 md:hover:bg-slate-700/80 transition-all press-effect text-left"
                    >
                      <div className="w-10 h-10 bg-[#2b6cb0]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-extrabold text-[#1a2536] truncate">{item.label}</p>
                        <p className="text-xs text-[#475569] mt-0.5 truncate">{item.desc}</p>
                      </div>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth={2} className="w-4 h-4 flex-shrink-0">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logout */}
        <div className="pt-2">
          <button
            onClick={handleLogout}
            className="w-full py-4 bg-[#2b6cb0]/10 border-2 border-[#1a2536] text-[#2b6cb0] font-extrabold rounded-2xl hover:bg-[#2b6cb0]/20 transition-all press-effect shadow-[2px_2px_0px_#1a2536]"
          >
            Keluar dari Akun Sigap
          </button>

          <p className="text-center text-xs text-[#475569] mt-4">
            Sigap v2.1.0 · Sistem Informasi Gawat dan Peringatan · Semarang
          </p>
        </div>

      </div>
    </div>
  )
}
