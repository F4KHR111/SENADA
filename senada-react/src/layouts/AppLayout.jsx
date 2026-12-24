import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import authService from '../services/authService'
import ErrorBoundary from '../components/ErrorBoundary'
import {
  FileSpreadsheet,
  Mail,
  Send,
  Scale,
  FileSignature,
  CheckSquare,
  BarChart3,
  LayoutDashboard,
  LogOut,
  User,
  Menu,
  X,
  Building2,
  Users,
  CheckCircle2,
  History,
  Truck,
  FileCheck,
  ClipboardList,
  ChevronDown,
} from 'lucide-react'

export function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, clearAuth } = useAuthStore()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = () => setIsUserDropdownOpen(false)
    if (isUserDropdownOpen) document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isUserDropdownOpen])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await authService.logout()
    } finally {
      clearAuth()
      navigate('/login')
    }
  }

  const primaryRole = user?.roles?.[0] || 'penyedia'

  const roleMenus = {
    admin: [
      { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      { label: 'User Management', path: '/admin/users', icon: <Users className="w-4 h-4" /> },
      { label: 'Verifikasi Vendor', path: '/admin/vendors', icon: <CheckCircle2 className="w-4 h-4" /> },
      { label: 'Audit Log', path: '/admin/audit-logs', icon: <History className="w-4 h-4" /> },
    ],
    ppk: [
      { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      { label: 'HPS', path: '/hps', icon: <FileSpreadsheet className="w-4 h-4" /> },
      { label: 'SPK', path: '/spk', icon: <FileSignature className="w-4 h-4" /> },
      { label: 'Serah Terima', path: '/serah-terima', icon: <CheckSquare className="w-4 h-4" /> },
    ],
    pbj: [
      { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      { label: 'Verifikasi HPS', path: '/hps', icon: <FileSpreadsheet className="w-4 h-4" /> },
      { label: 'Undangan', path: '/undangan', icon: <Mail className="w-4 h-4" /> },
      { label: 'Penawaran', path: '/penawaran', icon: <Send className="w-4 h-4" /> },
      { label: 'Negosiasi', path: '/negosiasi', icon: <Scale className="w-4 h-4" /> },
    ],
    penyedia: [
      { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      { label: 'Profil Perusahaan', path: '/vendor/profil', icon: <Building2 className="w-4 h-4" /> },
      { label: 'Undangan Masuk', path: '/undangan', icon: <Mail className="w-4 h-4" /> },
      { label: 'Penawaran Saya', path: '/penawaran', icon: <Send className="w-4 h-4" /> },
      { label: 'Negosiasi', path: '/negosiasi', icon: <Scale className="w-4 h-4" /> },
      { label: 'SPK Saya', path: '/spk', icon: <FileSignature className="w-4 h-4" /> },
      { label: 'Pengiriman', path: '/serah-terima', icon: <Truck className="w-4 h-4" /> },
    ],
    ppspm: [
      { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      { label: 'Resume SPK', path: '/laporan?tab=rekap', basePath: '/laporan', icon: <ClipboardList className="w-4 h-4" /> },
      { label: 'SPM Reference', path: '/laporan?tab=spm', basePath: '/laporan', icon: <FileCheck className="w-4 h-4" /> },
    ],
    petugas_laporan: [
      { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      { label: 'Resume SPK', path: '/laporan?tab=rekap', basePath: '/laporan', icon: <ClipboardList className="w-4 h-4" /> },
      { label: 'Laporan Realisasi', path: '/laporan?tab=realisasi', basePath: '/laporan', icon: <BarChart3 className="w-4 h-4" /> },
    ],
  }

  const visibleNavItems = roleMenus[primaryRole] || roleMenus.penyedia

  const roleLabels = {
    admin: 'Administrator',
    ppk: 'PPK',
    pbj: 'PBJ',
    penyedia: 'Penyedia',
    ppspm: 'PPSPM',
    petugas_laporan: 'Petugas Laporan',
  }

  const displayRoleLabel = roleLabels[primaryRole] || primaryRole.toUpperCase()

  const isActive = (item) => {
    const currentFull = location.pathname + location.search
    return (
      currentFull === item.path ||
      location.pathname === item.path ||
      (item.basePath &&
        location.pathname === item.basePath &&
        location.search.includes(item.path.split('?')[1] || '')) ||
      (!item.path.includes('?') &&
        item.path !== '/dashboard' &&
        location.pathname.startsWith(item.path))
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans flex flex-col">
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow duration-150 ${
          isScrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link
              to="/dashboard"
              className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]/40 rounded-lg"
            >
              <div className="w-8 h-8 rounded-lg bg-[#0F172A] flex items-center justify-center">
                <Building2 className="w-4 h-4 text-sky-300" aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <span className="text-sm font-bold text-[#0F172A] tracking-tight leading-none font-heading block">
                  SENADA
                </span>
                <span className="text-[10px] text-slate-500 font-medium leading-none mt-0.5 block">
                  Pengadaan Barang &amp; Jasa
                </span>
              </div>
            </Link>

            <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1.5">
              {visibleNavItems.map((item) => {
                const active = isActive(item)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]/40 ${
                      active
                        ? 'bg-[#0F172A] text-white'
                        : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100'
                    }`}
                  >
                    <span className={active ? 'text-sky-300' : 'text-slate-400'} aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                {displayRoleLabel}
              </span>

              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsUserDropdownOpen((prev) => !prev)
                  }}
                  aria-expanded={isUserDropdownOpen}
                  aria-label="Menu akun pengguna"
                  className="flex items-center gap-2 p-1 sm:pr-2.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]/40"
                >
                  <div className="w-7 h-7 rounded-md bg-[#0F172A] text-white flex items-center justify-center text-xs font-semibold">
                    {user?.name ? user.name.charAt(0).toUpperCase() : <User className="w-3.5 h-3.5" />}
                  </div>
                  <span className="hidden md:block text-xs font-medium text-[#0F172A] max-w-[130px] truncate">
                    {user?.name || 'Pengguna'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                      isUserDropdownOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isUserDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-60 bg-white border border-slate-200 rounded-xl shadow-modal overflow-hidden z-50">
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                      <p className="text-xs font-semibold text-[#0F172A] truncate">
                        {user?.name || 'Pengguna SENADA'}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">{user?.email}</p>
                      <div className="mt-2">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-slate-200/80 text-slate-700">
                          {displayRoleLabel}
                        </span>
                      </div>
                    </div>
                    <div className="p-1.5">
                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-red-500" aria-hidden="true" />
                        <span>{isLoggingOut ? 'Keluar...' : 'Keluar Aplikasi'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={isMobileMenuOpen}
                className="lg:hidden p-2 text-slate-600 hover:text-[#0F172A] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 shadow-lg">
            {visibleNavItems.map((item) => {
              const active = isActive(item)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-700 hover:text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  <span className={active ? 'text-sky-300' : 'text-slate-400'} aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              )
            })}
            <div className="pt-2 border-t border-slate-100 mt-2">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Keluar Aplikasi</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
    </div>
  )
}

export default AppLayout
