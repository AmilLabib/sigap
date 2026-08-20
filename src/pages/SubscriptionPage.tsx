import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useApp } from '../context/AppContext'

interface SubscriptionPlan {
  id: string
  name: string
  tagline: string
  initialPrice: number | string // Pemasangan Awal
  monthlyPrice: number // Bulanan
  isPopular?: boolean
  badgeStyle: string
  specs: string[]
}

export default function SubscriptionPage() {
  const { currentUser } = useApp()
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [billingCycle, setBillingCycle] = useState<'both' | 'monthly' | 'initial'>('both')
  const [subscribedPlan, setSubscribedPlan] = useState<string>('basic') // Default current plan
  const [showModal, setShowModal] = useState<boolean>(false)
  const [modalSuccess, setModalSuccess] = useState<boolean>(false)

  const plans: SubscriptionPlan[] = [
    {
      id: 'basic',
      name: 'Sigap Basic',
      tagline: 'Gratis Akses Aplikasi Keamanan Komplek',
      initialPrice: 0,
      monthlyPrice: 15000,
      badgeStyle: 'border-blue-200/50 bg-blue-50/50 text-blue-700',
      specs: [
        'Akses Aplikasi Sigap (SOS, Laporan, Peta Komplek)',
        'Notifikasi Keamanan Real-time Warga & Satpam',
        'Kontak Darurat Satpam & Kepolisian',
        'Riwayat Kejadian & Laporan Komplek',
      ],
    },
    {
      id: 'standar',
      name: 'Sigap Standar',
      tagline: 'Paket Standar Peralatan & Pemasangan',
      initialPrice: 4100000,
      monthlyPrice: 55000,
      isPopular: true,
      badgeStyle: 'border-blue-500/50 bg-blue-500/10 text-blue-600',
      specs: [
        'CCTV Monitoring High Definition',
        'Toa + Amplifier Pengumuman Komplek',
        'Kabel & Material Instalasi Lengkap',
        'Jasa Teknisi Pemasangan Profesional',
        'Termasuk Semua Fitur Sigap Basic',
      ],
    },
    {
      id: 'premium',
      name: 'Sigap Premium',
      tagline: 'Solusi Lengkap + Power Backup Panel Surya',
      initialPrice: 8000000,
      monthlyPrice: 70000,
      badgeStyle: 'border-amber-500/50 bg-amber-500/10 text-amber-600',
      specs: [
        'CCTV + Toa Speaker Integrasi',
        'Panel Surya + Baterai Inverter (Power Backup)',
        'Kabel & Material Ekstra Kualitas Tinggi',
        'Jasa Teknisi Pemasangan & Pemeliharaan',
        'Integrasi Smart AI Detection 24/7',
        'Termasuk Semua Fitur Sigap Standar',
      ],
    },
  ]

  const formatRupiah = (val: number | string) => {
    if (typeof val === 'string') return val
    if (val === 0) return 'Gratis'
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val)
  }

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId)
    setShowModal(true)
    setModalSuccess(false)
  }

  const handleConfirmSubscription = () => {
    setModalSuccess(true)
    setTimeout(() => {
      if (selectedPlan) setSubscribedPlan(selectedPlan)
      setShowModal(false)
      setModalSuccess(false)
    }, 2000)
  }

  const currentPlanObj = plans.find((p) => p.id === selectedPlan)

  return (
    <div className="pb-24 max-w-7xl mx-auto">
      <TopBar title="Paket Langganan Keamanan" />

      {/* Main Container */}
      <div className="px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        
        {/* Hero Banner */}
        <div className="mesh-gradient-hero rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
          <div className="orb orb-blue w-64 h-64 -top-12 -right-12 animate-breathe" />
          <div className="orb orb-cyan w-40 h-40 bottom-0 left-5 animate-breathe delay-300" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-300 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-400/30">
                Layanan Keamanan Perumahan
              </span>
              <h1 className="text-white text-2xl md:text-4xl font-black mt-3 leading-tight">Pilih Paket Keamanan Perumahan</h1>
              <p className="text-blue-200/80 text-xs md:text-sm mt-2 leading-relaxed max-w-lg">
                Lengkapi sistem keamanan perumahan Anda dengan peralatan CCTV High Definition, Toa Speaker Komplek, hingga Power Backup Panel Surya 24/7.
              </p>
            </div>

            {/* Current Active Plan Pill */}
            <div className="bg-white/20 rounded-2xl p-4 flex items-center gap-4 border-2 border-[#1a2536] flex-shrink-0 shadow-[2px_2px_0px_#1a2536]">
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-ping-slow status-glow-green" />
              <div>
                <p className="text-white/80 text-[10px] uppercase font-extrabold tracking-wider">Paket Aktif Saat Ini</p>
                <p className="text-white font-black text-base">{plans.find(p => p.id === subscribedPlan)?.name}</p>
              </div>
              <span className="text-xs bg-[#319795] text-white font-bold px-3 py-1 rounded-lg border border-[#1a2536] ml-2">
                Aktif
              </span>
            </div>
          </div>
        </div>

        {/* Filter / View Mode */}
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold text-[#1a2536] uppercase tracking-wider">Opsi Paket Peralatan & Fitur</p>
          <div className="flex bg-[#edf2f7] p-1 rounded-xl border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536]">
            <button
              onClick={() => setBillingCycle('both')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${billingCycle === 'both' ? 'bg-[#2b6cb0] text-white border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536]' : 'text-[#475569]'
                }`}
            >
              Semua Biaya
            </button>
            <button
              onClick={() => setBillingCycle('initial')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${billingCycle === 'initial' ? 'bg-[#2b6cb0] text-white border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536]' : 'text-[#475569]'
                }`}
            >
              Pemasangan
            </button>
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${billingCycle === 'monthly' ? 'bg-[#2b6cb0] text-white border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536]' : 'text-[#475569]'
                }`}
            >
              Bulanan
            </button>
          </div>
        </div>

        {/* Subscription Plans 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const isCurrent = subscribedPlan === plan.id
            return (
              <div
                key={plan.id}
                className={`card-blob-style p-6 border-2 transition-all flex flex-col justify-between relative ${plan.isPopular ? 'border-[#e2a540] shadow-xl' : 'border-[#cbd5e1]'
                  }`}
              >
                {/* Liquid decorative blobs */}
                <div className="card-blob-shape-tr" />
                <div className="card-blob-shape-br" />

                <div>
                  {/* Header */}
                  <div className="relative z-10 mb-4">
                    {plan.isPopular && (
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#e2a540] bg-[#e2a540]/10 px-3 py-1 rounded-full border border-[#e2a540]/40 mb-2">
                        Paling Populer
                      </span>
                    )}
                    <h3 className="text-[#1a2536] text-xl font-black">{plan.name}</h3>
                    <p className="text-[#475569] text-xs mt-1 leading-relaxed">{plan.tagline}</p>
                  </div>

                  {/* Pricing Grid */}
                  <div className="grid grid-cols-1 gap-2.5 mb-6 relative z-10">
                    {(billingCycle === 'both' || billingCycle === 'initial') && (
                      <div className="bg-[#edf2f7] rounded-xl p-3 border-2 border-[#1a2536] flex justify-between items-center shadow-[1px_1px_0px_#1a2536]">
                        <p className="text-[10px] text-[#475569] font-extrabold uppercase tracking-wider">Pemasangan Awal</p>
                        <p className="text-[#1a2536] text-base font-black">
                          {formatRupiah(plan.initialPrice)}
                        </p>
                      </div>
                    )}
                    {(billingCycle === 'both' || billingCycle === 'monthly') && (
                      <div className="bg-[#edf2f7] rounded-xl p-3 border-2 border-[#1a2536] flex justify-between items-center shadow-[1px_1px_0px_#1a2536]">
                        <p className="text-[10px] text-[#475569] font-extrabold uppercase tracking-wider">Iuran Bulanan</p>
                        <p className="text-[#2b6cb0] text-base font-black">
                          {formatRupiah(plan.monthlyPrice)} <span className="text-[10px] text-[#475569]/80 font-normal">/bln</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Specifications List */}
                  <div className="space-y-2.5 relative z-10 mb-6">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1a2536]">Spesifikasi & Fitur:</p>
                    {plan.specs.map((spec, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed">
                        <div className="w-4 h-4 rounded-full bg-[#2b6cb0]/10 text-[#2b6cb0] border border-[#2b6cb0]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="w-2.5 h-2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={isCurrent}
                  className={`w-full py-4 rounded-xl font-extrabold text-xs tracking-wider uppercase transition-all duration-200 press-effect z-10 relative border-2 border-[#1a2536] shadow-[2px_2px_0px_#1a2536] ${isCurrent
                    ? 'bg-[#319795]/10 text-[#319795] cursor-default'
                    : plan.isPopular
                      ? 'bg-[#e2a540] text-white hover:bg-[#dd6b20]'
                      : 'bg-[#2b6cb0] text-white hover:bg-[#1d4ed8]'
                    }`}
                >
                  {isCurrent ? '● Paket Aktif Saat Ini' : plan.initialPrice === 0 ? 'Pilih Paket Gratis' : 'Ajukan Pemasangan →'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && currentPlanObj && (
        <div className="fixed inset-0 bg-[#1a2536]/40 z-50 flex items-end sm:items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-[430px] glass-card-solid rounded-3xl p-6 animate-morph-in">
            {!modalSuccess ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-extrabold text-[#1a2536] text-lg">Konfirmasi Langganan</h3>
                  <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full bg-[#edf2f7] border-2 border-[#1a2536] flex items-center justify-center text-[#1a2536] hover:bg-[#e2e8f0] shadow-[1px_1px_0px_#1a2536]">
                    ✕
                  </button>
                </div>

                <div className="card-blob-style p-4 mb-4">
                  <div>
                    <h4 className="text-[#1a2536] font-extrabold text-sm">{currentPlanObj.name}</h4>
                    <p className="text-[#475569] text-xs">{currentPlanObj.tagline}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-6 text-xs text-gray-700">
                  <div className="flex justify-between py-1.5 border-b border-gray-100">
                    <span className="text-gray-500">Biaya Pemasangan Awal:</span>
                    <span className="font-bold text-[#1a2536]">{formatRupiah(currentPlanObj.initialPrice)}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gray-100">
                    <span className="text-gray-500">Iuran Bulanan:</span>
                    <span className="font-bold text-[#2b6cb0]">{formatRupiah(currentPlanObj.monthlyPrice)} / bln</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gray-100">
                    <span className="text-gray-500">Pemohon:</span>
                    <span className="font-bold text-[#1a2536]">{currentUser?.name} ({currentUser?.unitNo})</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-3.5 bg-[#edf2f7] border-2 border-[#1a2536] text-[#1a2536] font-bold rounded-xl text-xs hover:bg-[#e2e8f0] shadow-[2px_2px_0px_#1a2536]"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleConfirmSubscription}
                    className="flex-1 py-3.5 bg-[#2b6cb0] border-2 border-[#1a2536] text-white font-extrabold rounded-xl text-xs press-effect shadow-[2px_2px_0px_#1a2536] hover:bg-[#1d4ed8]"
                  >
                    Konfirmasi →
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-3 status-glow-green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2.5} className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-extrabold text-[#1a2536] mb-1">Permohonan Berhasil!</h3>
                <p className="text-xs text-gray-500">
                  Paket <strong className="text-[#2b6cb0]">{currentPlanObj.name}</strong> telah diajukan. Teknisi komplek akan menghubungi Anda.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
