import { BellOff } from 'lucide-react'
import { useApp } from '../context/AppContext'
import TopBar from '../components/TopBar'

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

const typeConfig = {
  darurat: {
    bg: 'bg-red-500/5', border: 'border-l-4 border-red-500', dot: 'bg-red-500',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
  },
  info: {
    bg: 'bg-blue-500/5', border: 'border-l-4 border-blue-500', dot: 'bg-blue-500',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 000-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>,
  },
  sukses: {
    bg: 'bg-emerald-500/5', border: 'border-l-4 border-emerald-500', dot: 'bg-emerald-500',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  peringatan: {
    bg: 'bg-yellow-500/5', border: 'border-l-4 border-yellow-500', dot: 'bg-yellow-500',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth={2} className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
  },
}

export default function NotificationsPage() {
  const { notifications, markNotificationRead, unreadCount } = useApp()

  return (
    <div className="pb-24 max-w-7xl mx-auto">
      <TopBar
        title="Notifikasi Komplek"
        rightElement={
          unreadCount > 0 ? (
            <span className="bg-red-500/10 text-red-500 md:bg-red-500/20 md:text-red-300 text-xs font-extrabold px-3 py-1 rounded-full border border-red-500/20">
              {unreadCount} Baru
            </span>
          ) : undefined
        }
      />

      <div className="px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 glass-card-solid md:bg-slate-800/80 md:border-slate-700 rounded-3xl">
            <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mb-4 border border-blue-500/20 shadow-lg shadow-blue-500/10">
              <BellOff className="w-10 h-10 text-blue-500" />
            </div>
            <p className="text-blue-950 md:text-white font-extrabold text-lg mb-1">Tidak Ada Notifikasi</p>
            <p className="text-gray-400 md:text-slate-400 text-sm text-center">Semua notifikasi pengumuman & kejadian komplek akan muncul di sini</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Unread section */}
            {notifications.some((n) => !n.read) && (
              <div>
                <p className="text-xs font-extrabold text-blue-600 md:text-cyan-400 uppercase tracking-widest mb-3">Belum Dibaca</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {notifications.filter((n) => !n.read).map((notif, idx) => {
                    const cfg = typeConfig[notif.type]
                    return (
                      <button
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={`w-full text-left glass-card-solid md:bg-slate-800/90 md:border-slate-700 ${cfg.border} rounded-2xl p-5 relative animate-slide-in-up hover-lift transition-all border border-white/60 shadow-lg`}
                        style={{ animationDelay: `${idx * 0.08}s` }}
                      >
                        <div className="absolute top-5 right-5 w-2.5 h-2.5 bg-blue-500 rounded-full animate-ping-slow" />
                        <div className="flex items-start gap-4">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                            {cfg.icon}
                          </div>
                          <div className="flex-1 pr-4">
                            <p className="font-extrabold text-sm text-blue-950 md:text-white leading-tight">{notif.title}</p>
                            <p className="text-xs text-gray-600 md:text-slate-300 mt-1.5 leading-relaxed">{notif.message}</p>
                            <p className="text-[11px] text-gray-400 md:text-slate-400 font-semibold mt-2">{formatRelative(notif.timestamp)}</p>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Read section */}
            {notifications.some((n) => n.read) && (
              <div>
                <p className="text-xs font-extrabold text-gray-400 md:text-slate-500 uppercase tracking-widest mb-3">Sudah Dibaca</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {notifications.filter((n) => n.read).map((notif) => {
                    const cfg = typeConfig[notif.type]
                    return (
                      <div
                        key={notif.id}
                        className="glass-card-solid md:bg-slate-900/60 md:border-slate-800 rounded-2xl p-5 opacity-70"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gray-100 md:bg-slate-800 grayscale opacity-60">
                            {cfg.icon}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-sm text-gray-700 md:text-slate-300 leading-tight">{notif.title}</p>
                            <p className="text-xs text-gray-500 md:text-slate-400 mt-1 leading-relaxed">{notif.message}</p>
                            <p className="text-[11px] text-gray-400 md:text-slate-500 font-semibold mt-2">{formatRelative(notif.timestamp)}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
