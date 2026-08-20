import type { Incident, IncidentStatus, IncidentType } from '../types'
import { useApp } from '../context/AppContext'

interface Props {
  incident: Incident | null
  onClose: () => void
}

const statusConfig: Record<IncidentStatus, { label: string; bg: string; text: string; glow: string }> = {
  aktif: { label: 'Aktif', bg: 'bg-red-500/10', text: 'text-red-500', glow: 'status-glow-red' },
  ditangani: { label: 'Ditangani', bg: 'bg-yellow-500/10', text: 'text-yellow-600', glow: 'status-glow-yellow' },
  selesai: { label: 'Selesai', bg: 'bg-emerald-500/10', text: 'text-emerald-600', glow: 'status-glow-green' },
}

const typeLabel: Record<IncidentType, string> = {
  maling: 'Maling',
  kerusuhan: 'Kerusuhan',
  kebakaran: 'Kebakaran',
  mencurigakan: 'Mencurigakan',
  lainnya: 'Lainnya',
}

function formatDateTime(date: Date): string {
  return date.toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export default function IncidentDetailModal({ incident, onClose }: Props) {
  const { currentUser } = useApp()

  if (!incident) return null

  const sc = statusConfig[incident.status]

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-2xl glass-card-solid md:bg-slate-900 md:border-slate-700 rounded-3xl overflow-hidden animate-morph-in flex flex-col max-h-[90vh] shadow-2xl">
        {/* Glowing status bar */}
        <div className={`h-1 w-full ${
          incident.status === 'aktif' ? 'bg-gradient-to-r from-red-500 via-red-400 to-orange-400' :
          incident.status === 'ditangani' ? 'bg-gradient-to-r from-yellow-500 via-yellow-400 to-amber-400' :
          'bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400'
        }`} />

        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-blue-100/50">
          <div>
            <h3 className="font-extrabold text-blue-950 text-lg">Detail Laporan</h3>
            <p className="text-xs text-gray-400 mt-0.5">{formatDateTime(incident.timestamp)}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center glass-card rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Status badge */}
          <div className="flex items-center justify-between">
            <p className="font-bold text-xs text-gray-400 uppercase tracking-wider">Status</p>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${sc.bg}`}>
              <div className={`w-2 h-2 rounded-full ${sc.glow} ${
                incident.status === 'aktif' ? 'bg-red-500 animate-ping-slow' :
                incident.status === 'ditangani' ? 'bg-yellow-500' :
                'bg-emerald-500'
              }`} />
              <span className={`text-xs font-bold ${sc.text}`}>
                {sc.label}
              </span>
            </div>
          </div>

          {/* Incident info cards */}
          <div className="glass-card rounded-2xl p-4">
            <p className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-3">Informasi Kejadian</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Jenis</p>
                <p className="text-sm font-bold text-blue-950">{typeLabel[incident.type]}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Tingkat Bahaya</p>
                {incident.isEmergency ? (
                  <span className="text-xs bg-red-500/10 text-red-500 font-bold px-2.5 py-1 rounded-lg inline-block">Darurat</span>
                ) : (
                  <span className="text-xs bg-gray-100 text-gray-600 font-bold px-2.5 py-1 rounded-lg inline-block">Biasa</span>
                )}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="p-4 flex gap-3 border-b border-blue-50/50">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth={2} className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-blue-950">{incident.location.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">Koordinat: {incident.location.lat}, {incident.location.lng}</p>
              </div>
            </div>
            <div className="w-full h-36 bg-blue-50">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${incident.location.lat},${incident.location.lng}&z=16&output=embed`}
                title="Lokasi Kejadian"
              ></iframe>
            </div>
          </div>

          {/* Description */}
          <div className="glass-card rounded-2xl p-4">
            <p className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-2">Detail Kejadian</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {incident.description}
            </p>
          </div>

          {/* People involved */}
          <div className="glass-card rounded-2xl p-4">
            <p className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-3">Pihak Terlibat</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-blue-200/50">
                  {incident.reportedBy.charAt(0)}
                </div>
                <div>
                  <p className="text-xs text-gray-400">Pelapor</p>
                  <p className="text-sm font-bold text-blue-950">{incident.reportedBy}</p>
                  <p className="text-xs text-gray-500">{incident.reporterAddress}</p>
                </div>
              </div>
              {incident.respondedBy && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-emerald-200/50">
                    {incident.respondedBy.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Ditangani Oleh</p>
                    <p className="text-sm font-bold text-emerald-700">{incident.respondedBy}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-blue-50/50 bg-gray-50/50 flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 glass-card text-gray-600 font-bold rounded-xl hover:bg-white transition-all press-effect">
            Tutup
          </button>
          {currentUser?.role === 'satpam' && (
            <a
              href="tel:081234567890"
              className="flex-1 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-xl hover:from-red-600 hover:to-red-700 transition-all flex items-center justify-center gap-2 press-effect shadow-lg shadow-red-200/50"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Hubungi Polisi
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
