import React from 'react'
import { Link } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { Button } from '../../components/Button'
import { Badge } from '../../components/Badge'
import { Card, CardHeader, CardBody } from '../../components/Card'
import { useAdminStats, useAdminAuditLogs } from '../admin/hooks/useAdmin'
import { useHpsList } from '../hps/hooks/useHps'
import { useSpkList } from '../spk/hooks/useSpk'
import { usePenawaranList } from '../penawaran/hooks/usePenawaran'
import { useUndanganList } from '../undangan/hooks/useUndangan'
import { useSpmList, useRealisasiList } from '../laporan/hooks/useLaporan'
import { formatDateTime, formatRupiah } from '../../utils/formatters'
import {
  FileSpreadsheet,
  Mail,
  Send,
  Scale,
  FileSignature,
  CheckSquare,
  BarChart3,
  ArrowRight,
  Users,
  CheckCircle2,
  History,
  Truck,
  Building2,
  FileCheck,
  ClipboardList,
  AlertTriangle,
  UserCheck,
  Clock,
} from 'lucide-react'

export function DashboardPage() {
  const { user } = useAuthStore()

  const roleLabels = {
    admin: 'Administrator',
    ppk: 'Pejabat Pembuat Komitmen (PPK)',
    pbj: 'Pejabat Pengadaan (PBJ)',
    penyedia: 'Penyedia / Rekanan',
    ppspm: 'Pejabat Penandatangan SPM (PPSPM)',
    petugas_laporan: 'Petugas Laporan Realisasi',
  }

  const roleDescriptions = {
    admin: 'Kelola akun pengguna, verifikasi legalitas rekanan, dan pantau audit log sistem.',
    ppk: 'Susun paket HPS, terbitkan serta tanda tangani SPK, dan catat berita acara serah terima.',
    pbj: 'Verifikasi HPS, terbitkan undangan pengadaan, evaluasi penawaran, dan kelola negosiasi.',
    penyedia: 'Lengkapi profil perusahaan, tanggapi undangan, ajukan penawaran, negosiasi, dan kirim barang.',
    ppspm: 'Tinjau Resume SPK dan catat nomor referensi Surat Perintah Membayar (SPM) SAKTI.',
    petugas_laporan: 'Pantau Resume SPK dan input realisasi penyerapan anggaran pengadaan.',
  }

  const primaryRole = user?.roles?.[0] || 'penyedia'
  const roleLabel = roleLabels[primaryRole] || primaryRole.toUpperCase()
  const roleDescription = roleDescriptions[primaryRole] || 'Ringkasan modul kerja dan status pengadaan aktif.'

  const roleModuleMap = {
    admin: [
      {
        title: 'User Management',
        description: 'Kelola data pengguna, penetapan peran, dan status akses akun.',
        path: '/admin/users',
        icon: <Users className="w-5 h-5" />,
      },
      {
        title: 'Verifikasi Vendor',
        description: 'Pemeriksaan legalitas perusahaan rekanan dan rekening bank.',
        path: '/admin/vendors',
        icon: <CheckCircle2 className="w-5 h-5" />,
      },
      {
        title: 'Audit Log Sistem',
        description: 'Pantau jejak aktivitas persetujuan, penawaran, dan perubahan data.',
        path: '/admin/audit-logs',
        icon: <History className="w-5 h-5" />,
      },
    ],
    ppk: [
      {
        title: 'HPS (Harga Perkiraan Sendiri)',
        description: 'Penyusunan rincian barang, volume, dan estimasi harga HPS.',
        path: '/hps',
        icon: <FileSpreadsheet className="w-5 h-5" />,
      },
      {
        title: 'Surat Pesanan / SPK',
        description: 'Penerbitan kontrak SPK dari hasil negosiasi dan ekspor PDF.',
        path: '/spk',
        icon: <FileSignature className="w-5 h-5" />,
      },
      {
        title: 'Serah Terima Barang / Jasa',
        description: 'Pemeriksaan berkas pengiriman dan penerbitan BAST.',
        path: '/serah-terima',
        icon: <CheckSquare className="w-5 h-5" />,
      },
    ],
    pbj: [
      {
        title: 'Verifikasi HPS',
        description: 'Pemeriksaan dan persetujuan rancangan HPS dari PPK.',
        path: '/hps',
        icon: <FileSpreadsheet className="w-5 h-5" />,
      },
      {
        title: 'Undangan Pengadaan',
        description: 'Pemilihan rekanan penyedia dan penerbitan undangan.',
        path: '/undangan',
        icon: <Mail className="w-5 h-5" />,
      },
      {
        title: 'Perbandingan Penawaran',
        description: 'Evaluasi berkas penawaran harga yang masuk dari rekanan.',
        path: '/penawaran',
        icon: <Send className="w-5 h-5" />,
      },
      {
        title: 'Negosiasi Harga',
        description: 'Klarifikasi teknis dan ronde tawar-menawar harga.',
        path: '/negosiasi',
        icon: <Scale className="w-5 h-5" />,
      },
    ],
    penyedia: [
      {
        title: 'Profil Perusahaan',
        description: 'Kelola legalitas badan usaha, NPWP, dan rekening bank.',
        path: '/vendor/profil',
        icon: <Building2 className="w-5 h-5" />,
      },
      {
        title: 'Undangan Masuk',
        description: 'Daftar paket pengadaan aktif untuk perusahaan Anda.',
        path: '/undangan',
        icon: <Mail className="w-5 h-5" />,
      },
      {
        title: 'Penawaran Saya',
        description: 'Riwayat dan status berkas penawaran harga Anda.',
        path: '/penawaran',
        icon: <Send className="w-5 h-5" />,
      },
      {
        title: 'Negosiasi',
        description: 'Ronde usulan harga negosiasi dari PBJ.',
        path: '/negosiasi',
        icon: <Scale className="w-5 h-5" />,
      },
      {
        title: 'SPK Saya',
        description: 'Daftar kontrak kerja / Surat Pesanan resmi.',
        path: '/spk',
        icon: <FileSignature className="w-5 h-5" />,
      },
      {
        title: 'Pengiriman & Serah Terima',
        description: 'Unggah bukti pengiriman barang dan pantau BAST.',
        path: '/serah-terima',
        icon: <Truck className="w-5 h-5" />,
      },
    ],
    ppspm: [
      {
        title: 'Resume SPK',
        description: 'Rekapitulasi kontrak SPK dan ekspor rujukan SAKTI.',
        path: '/laporan?tab=rekap',
        icon: <ClipboardList className="w-5 h-5" />,
      },
      {
        title: 'SPM Reference',
        description: 'Pencatatan nomor referensi SPM aplikasi SAKTI.',
        path: '/laporan?tab=spm',
        icon: <FileCheck className="w-5 h-5" />,
      },
    ],
    petugas_laporan: [
      {
        title: 'Resume SPK',
        description: 'Rekapitulasi kontrak SPK aktif dan serah terima.',
        path: '/laporan?tab=rekap',
        icon: <ClipboardList className="w-5 h-5" />,
      },
      {
        title: 'Laporan Realisasi Anggaran',
        description: 'Penginputan realisasi anggaran belanja pengadaan.',
        path: '/laporan?tab=realisasi',
        icon: <BarChart3 className="w-5 h-5" />,
      },
    ],
  }

  const accessibleModules = roleModuleMap[primaryRole] || roleModuleMap.penyedia

  const isAdmin = primaryRole === 'admin'
  const isPPK = primaryRole === 'ppk'
  const isPBJ = primaryRole === 'pbj'
  const isVendor = primaryRole === 'penyedia'
  const isPPSPM = primaryRole === 'ppspm'

  const { data: adminStatsData } = useAdminStats({ enabled: isAdmin })
  const { data: adminLogsData } = useAdminAuditLogs({ limit: 5, page: 1 }, { enabled: isAdmin })
  const adminStats = adminStatsData?.data
  const recentAuditLogs = adminLogsData?.data || []

  const { data: hpsData } = useHpsList({ limit: 100 })
  const { data: spkData } = useSpkList({ limit: 100 })
  const { data: penawaranData } = usePenawaranList({ limit: 100 })
  const { data: undanganData } = useUndanganList({ limit: 100 })
  const { data: spmData } = useSpmList()
  const { data: realisasiData } = useRealisasiList()

  const allHps = Array.isArray(hpsData?.data) ? hpsData.data : (hpsData?.data?.rows || [])
  const myHps = isPPK ? allHps.filter((h) => h.ppk_id === user?.id) : allHps

  const hpsDraftCount = myHps.filter((h) => h.status === 'draft').length
  const hpsVerifiedCount = myHps.filter((h) => h.status === 'verified').length
  const hpsFixedCount = myHps.filter((h) => h.status === 'fixed').length

  const allSpk = spkData?.data || []
  const mySpk = isPPK ? allSpk.filter((s) => s.ppk_id === user?.id) : allSpk
  const activeSpkCount = mySpk.filter((s) => s.status === 'active' || s.status === 'signed').length
  const draftSpkCount = mySpk.filter((s) => s.status === 'draft').length

  const hpsWaitingVerifyCount = allHps.filter((h) => h.status === 'draft').length
  const hpsVerifiedPBJCount = allHps.filter((h) => h.status === 'verified' || h.status === 'fixed').length
  const allPenawaran = penawaranData?.data || []
  const activeNegosiasiCount = allPenawaran.filter((p) => p.status === 'negotiating').length
  const submittedPenawaranCount = allPenawaran.filter((p) => p.status === 'submitted').length

  const myInvitations = undanganData?.data || []
  const newInvitationCount = myInvitations.filter((u) => u.status === 'sent').length
  const myPenawaranList = penawaranData?.data || []
  const vendorSubmittedPenawaranCount = myPenawaranList.filter((p) => p.status === 'submitted').length
  const vendorNegotiatingCount = myPenawaranList.filter((p) => p.status === 'negotiating').length
  const mySpkList = spkData?.data || []
  const vendorSpkActiveCount = mySpkList.filter((s) => s.status === 'active' || s.status === 'signed').length

  const spmReferenceList = spmData?.data || []
  const existingSpmSpkIds = new Set(spmReferenceList.map((s) => s.spk_id))
  const spkCompletedWithoutSpm = allSpk.filter((s) => {
    const isCompleted = s.status === 'completed' || s.serahTerima?.status === 'completed'
    const hasSpm = existingSpmSpkIds.has(s.id) || (s.spmReferences && s.spmReferences.length > 0)
    return isCompleted && !hasSpm
  })

  const realisasiList = realisasiData?.data || []
  const existingRealisasiSpkIds = new Set(realisasiList.map((r) => r.spk_id))
  const spkCompletedWithoutRealisasi = allSpk.filter((s) => {
    const isCompleted = s.status === 'completed' || s.serahTerima?.status === 'completed'
    const hasRealisasi = existingRealisasiSpkIds.has(s.id) || (s.laporanRealisasiList && s.laporanRealisasiList.length > 0)
    return isCompleted && !hasRealisasi
  })

  const statCards = {
    admin: [
      { label: 'Total Pengguna', value: adminStats?.total_users ?? 0, sub: 'Terdaftar di sistem', accent: 'navy', icon: Users },
      { label: 'Akun Aktif', value: adminStats?.active_users ?? 0, sub: 'Dapat mengakses portal', accent: 'blue', icon: UserCheck },
      { label: 'Vendor Menunggu', value: adminStats?.vendors?.pending ?? 0, sub: 'Perlu verifikasi berkas', accent: 'amber', alert: (adminStats?.vendors?.pending || 0) > 0, icon: Clock },
      { label: 'Vendor Terverifikasi', value: adminStats?.vendors?.verified ?? 0, sub: 'Siap diundang pengadaan', accent: 'green', icon: CheckCircle2 },
    ],
    ppk: [
      { label: 'HPS Draf', value: hpsDraftCount, sub: 'Dapat diperbarui', accent: 'gray', icon: FileSpreadsheet },
      { label: 'HPS Diverifikasi', value: hpsVerifiedCount, sub: 'Siap diundang', accent: 'blue', icon: CheckCircle2 },
      { label: 'HPS Terkunci', value: hpsFixedCount, sub: 'Status fixed', accent: 'green', icon: FileCheck },
      { label: 'SPK Aktif', value: activeSpkCount, sub: draftSpkCount > 0 ? `${draftSpkCount} menunggu TTE` : 'Berjalan', accent: 'navy', icon: FileSignature },
    ],
    pbj: [
      { label: 'HPS Menunggu Verifikasi', value: hpsWaitingVerifyCount, sub: 'Perlu ditinjau', accent: 'amber', alert: hpsWaitingVerifyCount > 0, icon: Clock },
      { label: 'HPS Siap Diundang', value: hpsVerifiedPBJCount, sub: 'Buat undangan', accent: 'blue', icon: Mail },
      { label: 'Penawaran Masuk', value: submittedPenawaranCount, sub: 'Menunggu evaluasi', accent: 'gray', icon: Send },
      { label: 'Negosiasi Berjalan', value: activeNegosiasiCount, sub: 'Perlu respons', accent: 'navy', icon: Scale },
    ],
    penyedia: [
      { label: 'Undangan Masuk', value: newInvitationCount, sub: 'Perlu direspons', accent: 'blue', alert: newInvitationCount > 0, icon: Mail },
      { label: 'Penawaran Diajukan', value: vendorSubmittedPenawaranCount, sub: 'Menunggu evaluasi', accent: 'gray', icon: Send },
      { label: 'Sedang Negosiasi', value: vendorNegotiatingCount, sub: 'Perlu persetujuan', accent: 'amber', icon: Scale },
      { label: 'SPK Aktif', value: vendorSpkActiveCount, sub: 'Pekerjaan berjalan', accent: 'green', icon: FileSignature },
    ],
    ppspm: [
      { label: 'SPK Menunggu SPM', value: spkCompletedWithoutSpm.length, sub: 'Belum ada referensi SPM', accent: 'amber', alert: spkCompletedWithoutSpm.length > 0, icon: Clock },
      { label: 'Total SPM Tercatat', value: spmReferenceList.length, sub: 'Sudah diproses', accent: 'green', icon: FileCheck },
    ],
    petugas_laporan: [
      { label: 'SPK Belum Dilaporkan', value: spkCompletedWithoutRealisasi.length, sub: 'Perlu input realisasi', accent: 'amber', alert: spkCompletedWithoutRealisasi.length > 0, icon: Clock },
      { label: 'Total Realisasi Tercatat', value: realisasiList.length, sub: 'Sudah dilaporkan', accent: 'green', icon: BarChart3 },
    ],
  }

  const cards = statCards[primaryRole] || []

  const accentBorderMap = {
    blue:  'border-t-[#0369A1]',
    green: 'border-t-emerald-600',
    amber: 'border-t-amber-600',
    gray:  'border-t-slate-400',
    navy:  'border-t-[#0F172A]',
  }

  const accentIconMap = {
    blue:  'bg-sky-50 text-[#0369A1]',
    green: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    gray:  'bg-slate-100 text-slate-600',
    navy:  'bg-slate-100 text-[#0F172A]',
  }

  const getRecentItemsConfig = () => {
    if (isAdmin) {
      return {
        title: 'Aktivitas Sistem Terbaru',
        subtitle: '5 catatan audit terakhir di platform SENADA',
        viewAllPath: '/admin/audit-logs',
        viewAllLabel: 'Semua Audit Log',
        emptyMessage: 'Belum ada aktivitas audit tercatat.',
        items: recentAuditLogs.map((log) => ({
          id: log.id,
          title: log.user?.name || 'Sistem',
          meta: `${log.user?.email || log.entity_type} · ${log.ip_address || '-'} · ${formatDateTime(log.created_at)}`,
          badge: log.action,
          variant: log.action === 'login' ? 'info' : log.action === 'reject' ? 'danger' : 'navy',
          path: '/admin/audit-logs',
        })),
      }
    }
    if (isPPK || isPBJ) {
      return {
        title: isPBJ ? 'Paket HPS Terbaru' : 'Daftar HPS Anda',
        subtitle: 'Paket pengadaan yang paling baru dibuat atau diperbarui',
        viewAllPath: '/hps',
        viewAllLabel: 'Lihat Semua HPS',
        emptyMessage: 'Belum ada paket HPS tersedia.',
        items: myHps.slice(0, 5).map((hps) => ({
          id: hps.id,
          title: hps.nama_paket || hps.nomor_hps || 'Paket HPS',
          meta: `${hps.nomor_hps || '-'} · ${formatRupiah(hps.total_hps || 0)}`,
          badge: hps.status,
          variant: hps.status === 'fixed' ? 'success' : hps.status === 'verified' ? 'info' : 'warning',
          path: `/hps/${hps.id}`,
        })),
      }
    }
    if (isVendor) {
      return {
        title: 'Undangan Pengadaan Terbaru',
        subtitle: 'Paket pengadaan yang ditujukan ke perusahaan Anda',
        viewAllPath: '/undangan',
        viewAllLabel: 'Semua Undangan',
        emptyMessage: 'Belum ada undangan pengadaan masuk.',
        items: myInvitations.slice(0, 5).map((und) => ({
          id: und.id,
          title: und.hps?.nama_paket || und.nomor_undangan || 'Undangan Pengadaan',
          meta: `${und.nomor_undangan || '-'}`,
          badge: und.status,
          variant: und.status === 'sent' ? 'info' : 'gray',
          path: `/undangan/${und.id}`,
        })),
      }
    }
    const queueList = isPPSPM ? spkCompletedWithoutSpm : spkCompletedWithoutRealisasi
    return {
      title: isPPSPM ? 'SPK Menunggu Referensi SPM' : 'SPK Belum Dilaporkan Realisasi',
      subtitle: 'Daftar kontrak selesai yang siap ditindaklanjuti',
      viewAllPath: isPPSPM ? '/laporan?tab=spm' : '/laporan?tab=realisasi',
      viewAllLabel: 'Buka Modul Pelaporan',
      emptyMessage: 'Seluruh SPK selesai sudah ditindaklanjuti.',
      items: queueList.slice(0, 5).map((spk) => ({
        id: spk.id,
        title: spk.nomor_spk || 'SPK Pengadaan',
        meta: formatRupiah(spk.nilai_kontrak || 0),
        badge: spk.status,
        variant: 'warning',
        path: isPPSPM ? '/laporan?tab=spm' : '/laporan?tab=realisasi',
      })),
    }
  }

  const recentFeed = getRecentItemsConfig()
  const totalRoleUsers = adminStats?.users_by_role?.reduce((sum, r) => sum + (Number(r.total) || 0), 0) || 1

  return (
    <div className="space-y-8 font-sans">
      {/* Open Executive Page Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 max-w-2xl">
          <Badge variant="info" size="sm">
            {roleLabel}
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight font-heading">
            Selamat datang, {user?.name || 'Pengguna'}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {roleDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {accessibleModules[0] && (
            <Link to={accessibleModules[0].path}>
              <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Buka {accessibleModules[0].title}
              </Button>
            </Link>
          )}
          {accessibleModules[1] && (
            <Link to={accessibleModules[1].path}>
              <Button variant="secondary" size="md">
                {accessibleModules[1].title}
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Admin Pending Vendor Alert */}
      {isAdmin && adminStats?.vendors?.pending > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-700" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-amber-950">
                {adminStats.vendors.pending} Rekanan Menunggu Verifikasi Dokumen
              </p>
              <p className="text-xs text-amber-800 mt-0.5">
                Periksa kelengkapan legalitas perusahaan rekanan (NPWP, NIB, dan rekening bank) sebelum disetujui.
              </p>
            </div>
          </div>
          <Link to="/admin/vendors" className="shrink-0">
            <Button variant="secondary" size="sm" className="border-amber-300 text-amber-900 hover:bg-amber-100">
              Verifikasi Sekarang
            </Button>
          </Link>
        </div>
      )}

      {/* KPI Summary Strip */}
      {cards.length > 0 && (
        <section aria-label="Ringkasan status pengadaan">
          <div
            className={`grid gap-4 ${
              cards.length <= 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {cards.map((card) => {
              const CardIcon = card.icon
              return (
                <div
                  key={card.label}
                  className={`p-5 rounded-xl bg-white border border-slate-200 border-t-2 shadow-card flex items-start justify-between gap-3 ${
                    accentBorderMap[card.accent] || accentBorderMap.gray
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      {card.label}
                    </p>
                    <p className="text-3xl font-bold text-[#0F172A] tabular-nums mt-2 leading-none font-heading">
                      {card.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-2 font-medium truncate">
                      {card.sub}
                    </p>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      accentIconMap[card.accent] || accentIconMap.gray
                    }`}
                    aria-hidden="true"
                  >
                    <CardIcon className="w-4 h-4" />
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* Full-Width Horizontal Module Grid */}
      <section aria-label="Modul layanan" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Modul Layanan
          </h2>
          <span className="text-xs text-slate-500">
            {accessibleModules.length} modul tersedia
          </span>
        </div>

        <div
          className={`grid gap-4 ${
            accessibleModules.length <= 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : accessibleModules.length === 3
              ? 'grid-cols-1 sm:grid-cols-3'
              : accessibleModules.length === 4
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {accessibleModules.map((mod, index) => (
            <Link
              key={mod.path}
              to={mod.path}
              className="group p-5 rounded-xl bg-white border border-slate-200 shadow-card hover:border-[#0369A1]/50 hover:shadow-md transition-all duration-150 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]/40"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-[#0F172A] text-[#0F172A] group-hover:text-white flex items-center justify-center transition-colors duration-150">
                    {mod.icon}
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400 group-hover:text-[#0369A1] transition-colors">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#0F172A] group-hover:text-[#0369A1] transition-colors font-heading">
                  {mod.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {mod.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-[#0369A1] transition-colors">
                <span>Buka Modul</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Balanced Equal-Height Bottom Row */}
      <div className={`grid grid-cols-1 gap-6 items-stretch ${isAdmin ? 'lg:grid-cols-12' : ''}`}>
        <Card className={`flex flex-col ${isAdmin ? 'lg:col-span-7' : ''}`}>
          <CardHeader
            title={recentFeed.title}
            subtitle={recentFeed.subtitle}
            action={
              <Link
                to={recentFeed.viewAllPath}
                className="text-xs font-semibold text-[#0369A1] hover:underline inline-flex items-center gap-1"
              >
                <span>{recentFeed.viewAllLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            }
          />
          <CardBody noPadding className="flex-1">
            {recentFeed.items.length === 0 ? (
              <div className="px-6 py-10 text-center text-xs text-slate-500">
                {recentFeed.emptyMessage}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentFeed.items.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0F172A] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5 tabular-nums">
                        {item.meta}
                      </p>
                    </div>
                    <Badge variant={item.variant} size="sm" className="uppercase">
                      {item.badge}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        {isAdmin && (
          <Card className="lg:col-span-5 flex flex-col">
            <CardHeader
              title="Distribusi Pengguna per Peran"
              subtitle="Proporsi akun terdaftar dan aktif"
              action={
                <Link
                  to="/admin/users"
                  className="text-xs font-semibold text-[#0369A1] hover:underline inline-flex items-center gap-1"
                >
                  <span>Kelola</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              }
            />
            <CardBody className="flex-1 flex flex-col justify-center space-y-3.5">
              {adminStats?.users_by_role?.length > 0 ? (
                adminStats.users_by_role.map((item) => {
                  const pct = Math.round(((Number(item.total) || 0) / totalRoleUsers) * 100)
                  return (
                    <div key={item.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#0F172A] uppercase tracking-wide">
                          {item.name}
                        </span>
                        <span className="text-slate-600 tabular-nums">
                          <strong className="text-[#0F172A]">{item.total}</strong> total ·{' '}
                          <span className="text-emerald-700 font-medium">{item.active} aktif</span>
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0F172A] rounded-full transition-all duration-300"
                          style={{ width: `${Math.max(pct, 4)}%` }}
                        />
                      </div>
                    </div>
                  )
                })
              ) : (
                <p className="text-xs text-slate-500 text-center py-6">
                  Memuat distribusi peran...
                </p>
              )}
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
