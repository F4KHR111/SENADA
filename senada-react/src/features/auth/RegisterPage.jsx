import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import authService from '../../services/authService'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import {
  Building2,
  User,
  Mail,
  Lock,
  Phone,
  FileText,
  MapPin,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
} from 'lucide-react'

const registerVendorSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Nama penanggung jawab minimal 2 karakter.')
      .max(100, 'Nama maksimal 100 karakter.'),
    email: z
      .string()
      .trim()
      .min(1, 'Email wajib diisi.')
      .email('Format alamat email tidak valid.')
      .max(100, 'Email maksimal 100 karakter.'),
    password: z
      .string()
      .min(8, 'Kata sandi minimal 8 karakter.')
      .max(100, 'Kata sandi maksimal 100 karakter.'),
    confirmPassword: z.string().min(1, 'Konfirmasi kata sandi wajib diisi.'),
    phone: z.string().trim().optional(),
    company_name: z
      .string()
      .trim()
      .min(2, 'Nama perusahaan minimal 2 karakter.')
      .max(150, 'Nama perusahaan maksimal 150 karakter.'),
    npwp: z
      .string()
      .trim()
      .min(15, 'NPWP minimal 15 karakter (contoh: 01.234.567.8-012.000).')
      .max(30, 'NPWP maksimal 30 karakter.'),
    city: z.string().trim().optional(),
    address: z.string().trim().optional(),
    bank_name: z.string().trim().optional(),
    bank_account_number: z.string().trim().optional(),
    bank_account_holder: z.string().trim().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Konfirmasi kata sandi tidak cocok.',
    path: ['confirmPassword'],
  })

export function RegisterPage() {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')
  const [registeredData, setRegisteredData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerVendorSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      company_name: '',
      npwp: '',
      city: '',
      address: '',
      bank_name: '',
      bank_account_number: '',
      bank_account_holder: '',
    },
  })

  const onSubmit = async (formData) => {
    setIsLoading(true)
    setServerError('')

    try {
      const { confirmPassword: _confirmPassword, ...payload } = formData
      const response = await authService.register(payload)
      if (response?.success) {
        setRegisteredData(response.data)
      } else {
        setServerError(response?.message || 'Pendaftaran gagal. Silakan periksa kembali data Anda.')
      }
    } catch (err) {
      const firstValidationMsg = err.response?.data?.errors?.[0]?.message
      const message =
        firstValidationMsg ||
        err.response?.data?.message ||
        err.message ||
        'Terjadi kesalahan saat mengirim pendaftaran penyedia.'
      setServerError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] grid grid-cols-1 lg:grid-cols-12 font-sans text-navy-900">
      {/* Left Brand Panel */}
      <aside className="hidden lg:flex lg:col-span-5 bg-[#0F172A] text-white relative overflow-hidden flex-col justify-between p-10 xl:p-12 border-r border-slate-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage: `url('/gedung-hero.jpg')`,
            backgroundPosition: 'center 35%',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.72) 45%, rgba(15, 23, 42, 0.96) 100%)',
          }}
          aria-hidden="true"
        />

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

        <div className="relative z-10 max-w-md my-auto py-8 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-medium">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Registrasi Rekanan Resmi
          </span>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white font-heading">
            Daftarkan perusahaan Anda untuk mengikuti pengadaan digital.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Setelah mendaftar, data legalitas perusahaan Anda akan masuk ke antrean verifikasi Admin. Setelah terverifikasi, Anda dapat menerima undangan pengadaan, mengajukan penawaran, negosiasi, dan menandatangani SPK secara elektronik.
          </p>

          <div className="bg-slate-900/75 backdrop-blur-md border border-white/15 rounded-xl p-4 space-y-2.5 text-xs text-slate-300">
            <p className="font-semibold text-white">Tahapan Aktivasi Rekanan:</p>
            <p>1. Isi akun PIC, identitas perusahaan, NPWP, dan rekening bank.</p>
            <p>2. Admin memverifikasi berkas pada menu Verifikasi Vendor.</p>
            <p>3. Perusahaan berstatus Terverifikasi siap menerima undangan PBJ.</p>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400">
          Sudah memiliki akun rekanan?{' '}
          <Link to="/login" className="text-sky-300 hover:text-white font-semibold underline">
            Masuk ke Portal
          </Link>
        </div>
      </aside>

      {/* Right Registration Form */}
      <main className="lg:col-span-7 flex flex-col justify-center items-center px-4 py-8 sm:px-8 overflow-y-auto">
        <div className="w-full max-w-2xl">
          <div className="mb-4 flex items-center justify-between">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Halaman Masuk
            </Link>
            <span className="text-xs font-bold text-[#0F172A] lg:hidden">SENADA</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] p-6 sm:p-8">
            {registeredData ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-semibold text-[#0F172A] font-heading">
                    Pendaftaran Penyedia Berhasil
                  </h2>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    Akun untuk{' '}
                    <strong className="text-[#0F172A]">
                      {registeredData.vendorProfile?.company_name || registeredData.name}
                    </strong>{' '}
                    ({registeredData.email}) telah terdaftar dengan status{' '}
                    <span className="font-semibold text-amber-700">Menunggu Verifikasi Admin</span>.
                  </p>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 max-w-md mx-auto text-left space-y-1">
                  <p>
                    <strong>Email Login:</strong> <span className="font-mono">{registeredData.email}</span>
                  </p>
                  <p>
                    <strong>NPWP:</strong>{' '}
                    <span className="font-mono">{registeredData.vendorProfile?.npwp || '-'}</span>
                  </p>
                  <p>
                    <strong>Status Verifikasi:</strong>{' '}
                    <span className="uppercase font-semibold text-amber-700">
                      {registeredData.vendorProfile?.verification_status || 'pending'}
                    </span>
                  </p>
                </div>
                <div className="pt-2">
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                    onClick={() => navigate('/login')}
                  >
                    Lanjut ke Halaman Masuk
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#0F172A] tracking-tight font-heading">
                    Pendaftaran Penyedia / Rekanan Baru
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Lengkapi data akun penanggung jawab dan legalitas badan usaha untuk diajukan ke verifikasi Admin.
                  </p>
                </div>

                {serverError && (
                  <div
                    role="alert"
                    className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div className="flex-1 font-medium leading-relaxed">{serverError}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  {/* Section 1: Akun PIC */}
                  <div className="space-y-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-1.5">
                      1. Akun Penanggung Jawab (PIC)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <Input
                        label="Nama Penanggung Jawab"
                        placeholder="Nama lengkap PIC / Direktur"
                        required
                        leftIcon={<User className="w-4 h-4" />}
                        error={errors.name?.message}
                        {...register('name')}
                      />
                      <Input
                        label="Nomor Telepon / WhatsApp"
                        placeholder="08xxxxxxxxxx"
                        leftIcon={<Phone className="w-4 h-4" />}
                        error={errors.phone?.message}
                        {...register('phone')}
                      />
                      <div className="sm:col-span-2">
                        <Input
                          label="Alamat Email Login"
                          type="email"
                          placeholder="rekanan@perusahaan.co.id"
                          required
                          leftIcon={<Mail className="w-4 h-4" />}
                          error={errors.email?.message}
                          {...register('email')}
                        />
                      </div>
                      <Input
                        label="Kata Sandi"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Minimal 8 karakter"
                        required
                        leftIcon={<Lock className="w-4 h-4" />}
                        rightIcon={
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        }
                        error={errors.password?.message}
                        {...register('password')}
                      />
                      <Input
                        label="Konfirmasi Kata Sandi"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Ulangi kata sandi"
                        required
                        leftIcon={<Lock className="w-4 h-4" />}
                        error={errors.confirmPassword?.message}
                        {...register('confirmPassword')}
                      />
                    </div>
                  </div>

                  {/* Section 2: Legalitas Perusahaan */}
                  <div className="space-y-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-1.5">
                      2. Identitas &amp; Legalitas Perusahaan
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="sm:col-span-2">
                        <Input
                          label="Nama Perusahaan (PT / CV / Badan Usaha)"
                          placeholder="Contoh: PT Mitra Pengadaan Nusantara"
                          required
                          leftIcon={<Building2 className="w-4 h-4" />}
                          error={errors.company_name?.message}
                          {...register('company_name')}
                        />
                      </div>
                      <Input
                        label="NPWP Perusahaan"
                        placeholder="01.234.567.8-012.000"
                        required
                        leftIcon={<FileText className="w-4 h-4" />}
                        error={errors.npwp?.message}
                        {...register('npwp')}
                      />
                      <Input
                        label="Kota / Domisili"
                        placeholder="Contoh: Yogyakarta"
                        leftIcon={<MapPin className="w-4 h-4" />}
                        error={errors.city?.message}
                        {...register('city')}
                      />
                      <div className="sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                          Alamat Lengkap Perusahaan
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Alamat kantor sesuai domisili / NIB"
                          className="w-full text-sm bg-white text-[#0F172A] placeholder:text-slate-400 rounded-lg border border-slate-300 hover:border-slate-400 py-2 px-3 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/15"
                          {...register('address')}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Rekening Bank (Opsional) */}
                  <div className="space-y-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-1.5">
                      3. Rekening Bank Pencairan (Opsional — dapat dilengkapi setelah login)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <Input
                        label="Nama Bank"
                        placeholder="Bank Mandiri / BRI / BCA"
                        leftIcon={<CreditCard className="w-4 h-4" />}
                        error={errors.bank_name?.message}
                        {...register('bank_name')}
                      />
                      <Input
                        label="Nomor Rekening"
                        placeholder="Nomor rekening"
                        error={errors.bank_account_number?.message}
                        {...register('bank_account_number')}
                      />
                      <Input
                        label="Atas Nama Rekening"
                        placeholder="Nama pemilik rekening"
                        error={errors.bank_account_holder?.message}
                        {...register('bank_account_holder')}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isLoading}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                    className="w-full"
                  >
                    Daftarkan Perusahaan Rekanan
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default RegisterPage

