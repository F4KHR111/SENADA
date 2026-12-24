import React from 'react'
import { Link } from 'react-router-dom'
import { Card, CardBody } from '../../components/Card'
import { Button } from '../../components/Button'
import { ArrowLeft, Clock } from 'lucide-react'

export function ModulePlaceholderPage({
  title = 'Modul Sedang Dalam Pengembangan',
  subtitle = 'Fitur ini telah terdaftar dalam arsitektur hak akses SENADA.',
  moduleName = 'Modul Sistem',
  icon: Icon = Clock,
}) {
  return (
    <div className="space-y-6 max-w-5xl mx-auto font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 bg-[#0F172A] text-sky-300 rounded-lg inline-flex items-center justify-center shrink-0 mt-0.5">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-[#0F172A] tracking-tight font-heading">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">{subtitle}</p>
          </div>
        </div>
      </div>

      <Card>
        <CardBody className="py-16 px-8 text-center space-y-4">
          <div className="w-14 h-14 bg-slate-100 text-[#0F172A] rounded-xl flex items-center justify-center mx-auto border border-slate-200">
            <Icon className="w-7 h-7 text-[#0369A1]" aria-hidden="true" />
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h2 className="text-lg font-semibold text-[#0F172A] font-heading">
              {moduleName}
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Modul ini siap dikembangkan sesuai alur kerja pengadaan sistem.
              Hak akses rute dan menu navigasi sidebar telah disesuaikan khusus untuk peran Anda.
            </p>
          </div>

          <div className="pt-4 flex items-center justify-center gap-3">
            <Link to="/dashboard">
              <Button variant="primary" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Kembali ke Dashboard
              </Button>
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}

export default ModulePlaceholderPage
