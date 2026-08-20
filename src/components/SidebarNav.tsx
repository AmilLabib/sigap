import { useLocation, useNavigate } from 'react-router-dom'
import { Siren, LogOut, Home, Video, CreditCard, FileText, Map, Phone, ShieldAlert, User, Bell } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function SidebarNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, unreadCount, logout } = useApp()

  if (!currentUser) return null

  const isWarga = currentUser.role === 'warga'

  const wargaNav = [
    { path: '/dashboard', label: 'Beranda Utama', icon: Home },
    { path: '/cctv', label: 'Pantau CCTV', icon: Video },
    { path: '/subscription', label: 'Paket Langganan', icon: CreditCard },
    { path: '/incidents', label: 'Riwayat Kejadian', icon: FileText },
    { path: '/map', label: 'Peta Komplek', icon: Map },
    { path: '/satpam-contact', label: 'Hubungi Satpam', icon: Phone },
    { path: '/notifications', label: 'Notifikasi', icon: Bell, badge: unreadCount },
    { path: '/profile', label: 'Profil Saya', icon: User },
  ]

  const satpamNav = [
    { path: '/satpam', label: 'Dashboard Satpam', icon: Home },
    { path: '/incidents', label: 'Semua Laporan', icon: FileText },
    { path: '/cctv', label: 'Monitor CCTV AI', icon: Video },
    { path: '/map', label: 'Peta Navigasi', icon: Map },
    { path: '/lapor-polisi', label: 'Lapor ke Polisi', icon: ShieldAlert },
    { path: '/notifications', label: 'Notifikasi', icon: Bell, badge: unreadCount },
    { path: '/profile', label: 'Profil Satpam', icon: User },
  ]

  const navItems = isWarga ? wargaNav : satpamNav

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="hidden md:flex flex-col fixed top-0 left-0 bottom-0 w-64 lg:w-72 bg-[#edf2f7] border-r-2 border-[#1a2536] text-[#1a2536] z-40 p-5 overflow-y-auto">
      {/* Brand Header */}
      <div className="flex items-center gap-3 pb-6 border-b border-[#1a2536]/15 mb-6 cursor-pointer" onClick={() => navigate(isWarga ? '/dashboard' : '/satpam')}>
        <img src="/logo1.png" alt="" className="w-12 h-12 object-contain" />
        <div>
          <h1 className="text-xl font-black tracking-tight text-[#1a2536]">
            Si<span className="text-[#2b6cb0]">gap</span>
          </h1>
          <p className="text-[11px] text-[#475569] font-medium">Security & Smart Housing</p>
        </div>
      </div>

      {/* User Info Card */}
      <div className="glass-dark rounded-2xl p-3.5 mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#546e8a] border-2 border-[#1a2536] flex items-center justify-center font-black text-sm text-white shadow-[1px_1px_0px_#1a2536]">
          {currentUser.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-[#1a2536] truncate">{currentUser.name}</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
              isWarga ? 'bg-[#2b6cb0]/10 text-[#2b6cb0] border border-[#2b6cb0]/30' : 'bg-[#319795]/10 text-[#319795] border border-[#319795]/30'
            }`}>
              {isWarga ? 'Warga' : 'Satpam'}
            </span>
            <span className="text-[10px] text-[#475569] truncate">{currentUser.unitNo}</span>
          </div>
        </div>
      </div>

      {/* Navigation Title */}
      <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#475569] mb-3 px-2">Menu Utama</p>

      {/* Nav List */}
      <nav className="space-y-1.5 flex-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-bold text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-[#2b6cb0] text-white border-2 border-[#1a2536] shadow-[2px_2px_0px_#1a2536]'
                  : 'text-[#475569] hover:text-[#1a2536] hover:bg-[#e2e8f0] border-2 border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#475569]'}`} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && item.badge > 0 ? (
                <span className="bg-[#2b6cb0] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                  {item.badge}
                </span>
              ) : null}
            </button>
          )
        })}
      </nav>

      {/* SOS Quick Button on Sidebar */}
      <div className="mt-6 pt-4 border-t border-[#1a2536]/15 space-y-3">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full flex items-center justify-center gap-2 py-3 bg-[#2b6cb0] text-white font-extrabold text-xs rounded-xl border-2 border-[#1a2536] shadow-[2px_2px_0px_#1a2536] hover:bg-[#1d4ed8] transition-all press-effect"
        >
          <Siren className="w-4 h-4 animate-pulse" />
          Sinyal SOS Darurat
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-[#475569] hover:text-[#2b6cb0] hover:bg-[#2b6cb0]/10 text-xs font-bold rounded-xl border-2 border-transparent hover:border-[#1a2536]/15 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Keluar
        </button>
      </div>
    </aside>
  )
}
