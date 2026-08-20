import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { mockUsers } from '../data/mockData'

export default function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [selectedUser, setSelectedUser] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handlePinInput = (digit: string) => {
    if (pin.length < 4) {
      setPin((p) => p + digit)
      setError('')
    }
  }

  const handleDelete = () => setPin((p) => p.slice(0, -1))

  const handleLogin = () => {
    if (!selectedUser) { setError('Pilih akun terlebih dahulu'); return }
    if (pin.length < 4) { setError('Masukkan PIN 4 digit'); return }
    setLoading(true)
    setTimeout(() => {
      const ok = login(selectedUser, pin)
      setLoading(false)
      if (ok) {
        const user = mockUsers.find((u) => u.id === selectedUser)
        navigate(user?.role === 'warga' ? '/dashboard' : '/satpam')
      } else {
        setError('PIN salah. Coba lagi.')
        setPin('')
      }
    }, 600)
  }

  const roleLabel = (role: string) =>
    role === 'warga' ? 'Warga' : 'Satpam'

  const roleColor = (role: string) =>
    role === 'warga'
      ? 'bg-[#2b6cb0]/10 text-[#2b6cb0] border border-[#2b6cb0]/20'
      : 'bg-[#319795]/10 text-[#319795] border border-[#319795]/20'

  return (
    <div className="min-h-screen mesh-gradient flex flex-col justify-between relative overflow-hidden">
      {/* Floating decorative orbs (rendered as soft watercolor stains in index.css) */}
      <div className="orb orb-blue w-96 h-96 -top-20 -right-20 animate-breathe" />
      <div className="orb orb-cyan w-80 h-80 top-1/3 -left-20 animate-breathe delay-200" />
      <div className="orb orb-violet w-64 h-64 bottom-20 right-10 animate-breathe delay-400" />

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative z-10 max-w-7xl mx-auto w-full">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Section (Desktop/Tablet) */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <img
              src="/logo2.png"
              alt="SIGAP"
              className="w-56 md:w-64 lg:w-72 h-auto mb-5 animate-float-slow"
            />
            <p className="text-[#475569] text-base md:text-lg mt-3 font-medium max-w-md leading-relaxed">
              Platform Digital Keamanan & Manajemen Komplek Perumahan Modern
            </p>

            {/* Desktop feature bullets */}
            <div className="hidden lg:grid grid-cols-2 gap-4 mt-8 max-w-lg">
              {[
                { title: 'Sinyal SOS Darurat', desc: 'Alert ke seluruh warga & satpam seketika' },
                { title: 'Monitoring CCTV AI', desc: 'Deteksi pergerakan mencurigakan 24/7' },
                { title: 'Integrasi Speaker', desc: 'Pengumuman toa komplek terpusat' },
                { title: 'Peta & Respon Cepat', desc: 'Navigasi ke lokasi kejadian real-time' },
              ].map((f, i) => (
                <div key={i} className="glass rounded-2xl p-4">
                  <div className="w-2 h-2 rounded-full bg-[#2b6cb0] mb-2" />
                  <p className="text-[#1a2536] font-extrabold text-sm">{f.title}</p>
                  <p className="text-[#475569] text-xs mt-0.5 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section: Login Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md glass rounded-3xl p-6 md:p-8 animate-morph-in">
              <h2 className="text-2xl font-black text-[#1a2536] mb-2">Masuk ke Akun</h2>
              <p className="text-xs text-[#475569] mb-6">Pilih profil akun demonstrasi di bawah ini</p>

              {/* User selector */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-[#475569] mb-2.5 uppercase tracking-wider">Pilih Akun</label>
                <div className="grid grid-cols-1 gap-2.5">
                  {mockUsers.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => { setSelectedUser(u.id); setPin(''); setError('') }}
                      className={`w-full flex items-center gap-3 p-3.5 rounded-2xl transition-all duration-300 ${
                        selectedUser === u.id
                          ? 'bg-[#edf2f7] border-2 border-[#1a2536] shadow-[2px_2px_0px_#1a2536]'
                          : 'bg-[#ffffff] border-2 border-[#cbd5e1] hover:border-[#1a2536] hover:bg-[#f0f4f8]'
                      }`}
                    >
                      <div className="w-11 h-11 bg-[#546e8a] border-2 border-[#1a2536] rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-[1px_1px_0px_#1a2536]">
                        {u.avatar}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-extrabold text-sm text-[#1a2536]">{u.name}</p>
                        <p className="text-xs text-[#475569]">{u.unitNo} · {u.complex}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${roleColor(u.role)}`}>
                        {roleLabel(u.role)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* PIN display */}
              {selectedUser && (
                <div className="mb-6 animate-fade-in">
                  <label className="block text-xs font-bold text-[#475569] mb-2 uppercase tracking-wider">PIN 4 Digit</label>
                  <div className="flex gap-3 justify-center mb-4">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                          i < pin.length
                            ? 'border-[#1a2536] bg-[#2b6cb0]/10 shadow-[2px_2px_0px_#1a2536]'
                            : 'border-[#cbd5e1] bg-[#f0f4f8]'
                        }`}
                      >
                        {i < pin.length ? (
                          <div className="w-3.5 h-3.5 bg-[#2b6cb0] border border-[#1a2536] rounded-full shadow-md" />
                        ) : null}
                      </div>
                    ))}
                  </div>

                  {/* Numpad */}
                  <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                    {['1','2','3','4','5','6','7','8','9','', '0','⌫'].map((d, i) => (
                      <button
                        key={i}
                        onClick={() => d === '⌫' ? handleDelete() : d !== '' ? handlePinInput(d) : undefined}
                        disabled={d === ''}
                        className={`h-12 rounded-xl font-bold text-lg transition-all duration-200 press-effect ${
                          d === ''
                            ? 'invisible'
                            : d === '⌫'
                            ? 'bg-[#edf2f7] text-[#2b6cb0] border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536] hover:bg-[#e2e8f0]'
                            : 'bg-[#ffffff] text-[#1a2536] border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536] hover:bg-[#f0f4f8]'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <p className="text-red-600 text-xs font-semibold text-center mb-4 animate-fade-in">
                  {error}
                </p>
              )}

              <button
                onClick={handleLogin}
                disabled={loading || !selectedUser || pin.length < 4}
                className="w-full py-4 bg-[#2b6cb0] border-2 border-[#1a2536] text-white font-black rounded-2xl hover:bg-[#1d4ed8] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[3px_3px_0px_#1a2536] press-effect relative overflow-hidden"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="30 60" />
                    </svg>
                    Memverifikasi...
                  </span>
                ) : 'Masuk ke Aplikasi →'}
              </button>

              <p className="text-center text-xs text-[#475569] mt-4">
                Demo: PIN warga <strong className="text-[#1a2536]">1234</strong> · satpam <strong className="text-[#1a2536]">5678</strong>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-6 relative z-10">
        <p className="text-[#475569] text-xs">© 2026 Sigap · Sistem Informasi Gawat dan Peringatan</p>
      </div>
    </div>
  )
}
