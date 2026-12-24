import React from 'react'

export function Badge({
  children,
  variant = 'gray',
  size = 'md',
  dot = false,
  className = '',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center font-semibold rounded-md border select-none transition-colors whitespace-nowrap'

  const variantStyles = {
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    danger:  'bg-red-50 text-red-800 border-red-200',
    info:    'bg-sky-50 text-[#0369A1] border-sky-200',
    navy:    'bg-slate-100 text-[#0F172A] border-slate-200',
    gray:    'bg-slate-100 text-slate-700 border-slate-200',
  }

  const dotColorStyles = {
    success: 'bg-emerald-600',
    warning: 'bg-amber-600',
    danger:  'bg-red-600',
    info:    'bg-[#0369A1]',
    navy:    'bg-[#0F172A]',
    gray:    'bg-slate-500',
  }

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 gap-1.5',
    md: 'text-xs px-2.5 py-0.5 gap-1.5',
    lg: 'text-xs px-3 py-1 gap-2',
  }

  return (
    <span
      className={`${baseStyles} ${variantStyles[variant] || variantStyles.gray} ${
        sizeStyles[size] || sizeStyles.md
      } ${className}`}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
            dotColorStyles[variant] || dotColorStyles.gray
          }`}
        />
      )}
      <span>{children}</span>
    </span>
  )
}

export default Badge
