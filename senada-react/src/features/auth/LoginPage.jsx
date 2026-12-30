import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import authService from '../../services/authService'
import { requestMicrosoftIdToken } from '../../services/msalAuth'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Badge } from '../../components/Badge'
import {
  Building2,
  Lock,
  Mail,
  AlertCircle,
  Smartphone,
  ArrowLeft,
  Loader2,
  Eye,
  EyeOff,
  ChevronDown,
  UserCheck,
  ArrowRight,
  FileSpreadsheet,
  Send,
  FileSignature,
  BarChart3,
} from 'lucide-react'

const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email wajib diisi.')
    .email('Format alamat email tidak valid.'),
  password: z
    .string()
    .min(1, 'Kata sandi wajib diisi.')
    .min(6, 'Kata sandi minimal 6 karakter.'),
})

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Penyusunan & Verifikasi HPS',
    actor: 'PPK & Pejabat Pengadaan',
    summary: 'Susun rincian spesifikasi, volume, atau impor langsung dari template Excel instansi lalu kunci nilai HPS.',
    icon: FileSpreadsheet,
  },
  {
    step: '02',
    title: 'Undangan & Penawaran Rekanan',
    actor: 'PBJ & Penyedia Terverifikasi',
    summary: 'Kirim undangan pengadaan resmi ke penyedia terverifikasi dan terima dokumen penawaran secara digital.',
    icon: Send,
  },
  {
    step: '03',
    title: 'Negosiasi & Penerbitan SPK',
    actor: 'PBJ, PPK & Penyedia',
    summary: 'Catat putaran negosiasi harga secara transparan hingga penerbitan kontrak SPK resmi siap cetak.',
    icon: FileSignature,
  },
  {
    step: '04',
    title: 'Serah Terima & Realisasi SAKTI',
    actor: 'PPK, PPSPM & Pelaporan',
    summary: 'Terbitkan BAST/BAP, evaluasi kinerja vendor, dan catat referensi nomor SPM SAKTI serta realisasi kas.',
    icon: BarChart3,
  },
]

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setAuth } = useAuthStore()

  const [serverError, setServerError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [mfaChallenge, setMfaChallenge] = useState(null)
  const [isMfaVerifying, setIsMfaVerifying] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showDemoAccounts, setShowDemoAccounts] = useState(false)
  const [selectedDemoEmail, setSelectedDemoEmail] = useState('')
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const [isStagePaused, setIsStagePaused] = useState(false)

  useEffect(() => {
    if (isStagePaused) return
    const timer = window.setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [isStagePaused])

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const quickTestAccounts = [
    { role: 'Admin', email: 'admin@senada.go.id', pass: 'Admin#SENADA2026' },
    { role: 'PPK', email: 'ppk@senada.go.id', pass: 'Ppk12345!' },
    { role: 'PBJ', email: 'pbj@senada.go.id', pass: 'Pbj12345!' },
    { role: 'Penyedia', email: 'vendor1@test.com', pass: 'Vendor123!' },
    { role: 'PPSPM', email: 'ppspm@senada.go.id', pass: 'Ppspm123!' },
    { role: 'Pelaporan', email: 'petugas@senada.go.id', pass: 'Petugas123!' },
  ]

  const setDemoAccount = (email, pass) => {
    setValue('email', email, { shouldValidate: true })
    setValue('password', pass, { shouldValidate: true })
    setSelectedDemoEmail(email)
    setServerError('')
  }

  const completeLogin = (data) => {
    const { user, accessToken } = data
    setAuth(user, accessToken)
    const destination = location.state?.from?.pathname || '/dashboard'
    navigate(destination, { replace: true })
  }

  const runMicrosoftPopup = async (challenge) => {
    setIsMfaVerifying(true)
    setServerError('')

    try {
      const targetEmail = challenge.user?.microsoft_email || challenge.user?.email || ''
      const isPlaceholderDemo =
        !challenge.user?.microsoft_email &&
        (targetEmail.endsWith('@senada.go.id') || targetEmail.endsWith('@test.com'))

      const idToken = await requestMicrosoftIdToken(isPlaceholderDemo ? undefined : targetEmail)
      const response = await authService.verifyMicrosoft({
        mfaToken: challenge.mfaToken,
        idToken,
      })

      if (response.success && response.data) {
        completeLogin(response.data)
      } else {
        setServerError(response.message || 'Verifikasi Microsoft Authenticator gagal.')
      }
    } catch (err) {
      console.error('Microsoft Authenticator Error:', err)
      if (err?.errorCode === 'user_cancelled') {
        setServerError('Kotak verifikasi Microsoft ditutup. Klik tombol di bawah untuk membuka kembali.')
      } else if (err?.errorCode === 'timed_out') {
        setServerError('Waktu verifikasi Microsoft habis. Klik tombol di bawah untuk mencoba kembali.')
      } else if (err?.errorCode === 'popup_window_error') {
        setServerError('Browser memblokir kotak popup otomatis. Klik tombol di bawah untuk membukanya.')
      } else {
        const message =
          err.response?.data?.message ||
          err.message ||
          'Gagal memverifikasi sesi melalui Microsoft Authenticator.'
        setServerError(message)
      }
    } finally {
      setIsMfaVerifying(false)
    }
  }

  const onSubmit = async (formData) => {
    setIsLoading(true)
    setServerError('')

    try {
      const response = await authService.login(formData)

      if (response.success && response.data) {
        if (response.data.requiresMfa) {
          const challenge = {
            mfaToken: response.data.mfaToken,
            isFirstSetup: Boolean(response.data.isFirstSetup),
            user: response.data.user,
          }
          setMfaChallenge(challenge)
          setIsLoading(false)

          if (!challenge.isFirstSetup) {
            await runMicrosoftPopup(challenge)
          }
          return
        }

        completeLogin(response.data)
      } else {
        setServerError(response.message || 'Login gagal. Periksa kembali email dan kata sandi Anda.')
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        'Terjadi kesalahan saat menghubungi server pengadaan.'
      setServerError(message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancelMfa = () => {
    setMfaChallenge(null)
    setIsMfaVerifying(false)
    setServerError('')
  }

  const activeStage = WORKFLOW_STAGES[activeStageIndex]
  const ActiveStageIcon = activeStage.icon

  return (
    <div className="min-h-screen bg-[#F8FAFC] grid grid-cols-1 lg:grid-cols-12 font-sans text-navy-900">
      {/* Left Architectural Showcase Panel */}
      <aside className="hidden lg:flex lg:col-span-6 bg-[#0F172A] text-white relative overflow-hidden flex-col justify-between p-10 xl:p-14 border-r border-slate-800 group">
        {/* Crisp Architectural Photo Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55 transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          style={{
            backgroundImage: `url('/gedung-hero.jpg')`,
            backgroundPosition: 'center 35%',
          }}
          aria-hidden="true"
        />
        {/* Deep Directional Overlay for 4.5:1+ Text Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.62) 45%, rgba(15, 23, 42, 0.94) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Top Bar: Brand */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-sm">
            <Building2 className="w-5 h-5 text-sky-300" aria-hidden="true" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight block leading-none font-heading">
              SENADA
            </span>
            <span className="text-[11px] text-slate-300 tracking-wide">
              Sistem Pengadaan Barang &amp; Jasa
            </span>
          </div>
        </div>

        {/* Center Headline */}
        <div className="relative z-10 max-w-lg my-auto py-8">
          <h1 className="text-3xl xl:text-[38px] font-semibold leading-[1.15] tracking-tight text-white font-heading">
            Satu alur terukur dari penyusunan HPS hingga realisasi SAKTI.
          </h1>
          <p className="mt-4 text-sm text-slate-200/90 leading-relaxed max-w-md">
            Setiap tahapan pengadaan terekam berurutan sesuai peran wewenang untuk menjaga akuntabilitas, kecepatan proses, dan transparansi anggaran.
          </p>
        </div>

        {/* Interactive Stage Switcher Card */}
        <div
          className="relative z-10 bg-slate-900/75 backdrop-blur-md border border-white/15 rounded-2xl p-5 shadow-lg space-y-4"
          onMouseEnter={() => setIsStagePaused(true)}
          onMouseLeave={() => setIsStagePaused(false)}
          onFocus={() => setIsStagePaused(true)}
          onBlur={() => setIsStagePaused(false)}
        >
          <div className="flex items-start gap-3.5 min-h-[76px]">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center shrink-0 text-sky-300">
              <ActiveStageIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold text-sky-300">
                  Tahap {activeStage.step}
                </span>
                <span className="text-slate-500">·</span>
                <span className="text-[11px] font-medium text-slate-300 truncate">
                  {activeStage.actor}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white mt-0.5 font-heading">
                {activeStage.title}
              </h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {activeStage.summary}
              </p>
            </div>
          </div>

          {/* Clickable Stage Selector Tabs */}
          <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/10" role="tablist" aria-label="Tahapan pengadaan">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStageIndex
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`text-left px-2.5 py-2 rounded-lg border transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSelected
                      ? 'bg-white/15 border-sky-400/50 text-white'
                      : 'bg-white/5 border-transparent text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[10px] font-semibold block text-sky-300">
                    {stage.step}
                  </span>
                  <span className="text-[11px] font-medium truncate block mt-0.5">
                    {stage.title.split(' ')[0]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </aside>

      {/* Right Sign-In Workspace */}
      <main
        className="lg:col-span-6 relative flex flex-col justify-center items-center px-4 py-10 sm:px-8 bg-[#F8FAFC] bg-grid-slate overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(3, 105, 161, 0.08), transparent 48%), radial-gradient(rgba(15, 23, 42, 0.07) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 22px 22px',
        }}
      >
        <div className="w-full max-w-md relative z-10 animate-fade-slide-up">
          {/* Mobile Header Brand */}
          <div className="flex items-center justify-between gap-3 mb-7 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center shadow-sm">
                <Building2 className="w-5 h-5 text-sky-300" aria-hidden="true" />
              </div>
              <div>
                <span className="text-lg font-bold text-[#0F172A] tracking-tight font-heading block leading-none">
                  SENADA
                </span>
                <span className="text-xs text-slate-500">
                  Sistem Pengadaan Barang &amp; Jasa
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] p-7 sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-[#0F172A] tracking-tight font-heading">
                {mfaChallenge
                  ? mfaChallenge.isFirstSetup
                    ? 'Aktivasi Verifikasi Perangkat'
                    : 'Verifikasi Microsoft Authenticator'
                  : 'Masuk ke Portal SENADA'}
              </h2>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                {mfaChallenge
                  ? 'Tahap kedua untuk memastikan akses dilakukan oleh pemilik akun.'
                  : 'Masukkan email dan kata sandi yang terdaftar untuk melanjutkan.'}
              </p>
            </div>

            {serverError && (
              <div
                role="alert"
                className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-xs text-red-800"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 font-medium leading-relaxed">{serverError}</div>
              </div>
            )}

            {mfaChallenge ? (
              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F172A] flex items-center justify-center shrink-0">
                    {isMfaVerifying ? (
                      <Loader2 className="w-5 h-5 text-white animate-spin" aria-hidden="true" />
                    ) : (
                      <Smartphone className="w-5 h-5 text-sky-300" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {isMfaVerifying
                          ? 'Menunggu Persetujuan di HP...'
                          : mfaChallenge.isFirstSetup
                            ? 'Penautan Perangkat Pertama'
                            : 'Konfirmasi Masuk'}
                      </p>
                      {mfaChallenge.isFirstSetup && !isMfaVerifying && (
                        <Badge variant="info" size="sm">
                          Setup Awal
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 truncate">
                      {mfaChallenge.user?.name} ({mfaChallenge.user?.email})
                    </p>
                    {!mfaChallenge.isFirstSetup && mfaChallenge.user?.microsoft_email && (
                      <p className="text-[11px] text-[#0369A1] mt-1 truncate">
                        Tertaut ke <strong>{mfaChallenge.user.microsoft_email}</strong>
                      </p>
                    )}
                  </div>
                </div>

                {mfaChallenge.isFirstSetup ? (
                  <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <p className="font-semibold text-[#0F172A]">Langkah Aktivasi Pertama</p>
                    <p>
                      Akun Anda belum tertaut ke Microsoft Authenticator. Klik tombol di bawah untuk menautkan akun Microsoft Anda melalui kotak verifikasi.
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Setelah tertaut, login berikutnya akan langsung membuka kotak persetujuan ke perangkat ini.
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Selesaikan verifikasi pada kotak kecil Microsoft yang terbuka dan pilih angka yang sesuai di aplikasi{' '}
                    <strong className="text-[#0F172A]">Microsoft Authenticator</strong> pada HP Anda.
                  </p>
                )}

                {!isMfaVerifying && (
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => runMicrosoftPopup(mfaChallenge)}
                    className="w-full active:scale-[0.99]"
                  >
                    {mfaChallenge.isFirstSetup
                      ? 'Tautkan & Verifikasi Microsoft Authenticator'
                      : 'Buka Kotak Verifikasi Microsoft'}
                  </Button>
                )}

                <button
                  type="button"
                  onClick={handleCancelMfa}
                  disabled={isMfaVerifying}
                  className="w-full py-2 text-xs font-medium text-slate-500 hover:text-[#0F172A] flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Kembali / Ganti Akun
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <Input
                  label="Alamat Email"
                  type="email"
                  autoComplete="email"
                  placeholder="nama@instansi.go.id"
                  required
                  leftIcon={<Mail className="w-4 h-4" />}
                  error={errors.email?.message}
                  {...register('email')}
                />

                <Input
                  label="Kata Sandi"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi"
                  required
                  leftIcon={<Lock className="w-4 h-4" />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="text-slate-400 hover:text-slate-700 p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]/40 cursor-pointer pointer-events-auto"
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  }
                  error={errors.password?.message}
                  {...register('password')}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full mt-2 active:scale-[0.99]"
                >
                  Masuk ke Sistem
                </Button>

                <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
                  Belum terdaftar sebagai rekanan?{' '}
                  <Link
                    to="/register"
                    className="font-semibold text-[#0369A1] hover:text-[#0F172A] underline underline-offset-2"
                  >
                    Daftar Penyedia Baru
                  </Link>
                </div>
              </form>
            )}
          </div>

          {/* Collapsible Quick Demo Bar */}
          {!mfaChallenge && (
            <div className="mt-4 bg-white/90 backdrop-blur-xs rounded-xl border border-slate-200/90 shadow-subtle">
              <button
                type="button"
                onClick={() => setShowDemoAccounts((prev) => !prev)}
                aria-expanded={showDemoAccounts}
                className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <UserCheck className="w-3.5 h-3.5 text-[#0369A1]" aria-hidden="true" />
                  <span>Isi Cepat Akun Demo</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${
                    showDemoAccounts ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {showDemoAccounts && (
                <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {quickTestAccounts.map((acc) => {
                    const isPicked = selectedDemoEmail === acc.email
                    return (
                      <button
                        key={acc.role}
                        type="button"
                        onClick={() => setDemoAccount(acc.email, acc.pass)}
                        className={`px-2.5 py-2 rounded-lg border text-left transition-all duration-150 cursor-pointer ${
                          isPicked
                            ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                            : 'border-slate-200 bg-slate-50/80 hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] group'
                        }`}
                      >
                        <p
                          className={`text-[11px] font-semibold leading-tight ${
                            isPicked ? 'text-white' : 'text-[#0F172A] group-hover:text-white'
                          }`}
                        >
                          {acc.role}
                        </p>
                        <p
                          className={`text-[10px] truncate mt-0.5 ${
                            isPicked ? 'text-slate-300' : 'text-slate-500 group-hover:text-slate-300'
                          }`}
                        >
                          {acc.email}
                        </p>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default LoginPage
