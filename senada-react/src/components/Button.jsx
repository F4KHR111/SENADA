import React from 'react'
import { Loader2 } from 'lucide-react'

export const Button = React.forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    pill = false,
    isLoading = false,
    disabled = false,
    leftIcon = null,
    rightIcon = null,
    className = '',
    type = 'button',
    ...props
  },
  ref
) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]/35 focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none'

  const shapeStyles = pill ? 'rounded-full' : 'rounded-lg'

  const variantStyles = {
    primary:
      'bg-[#0F172A] text-white hover:bg-[#1E293B] active:bg-[#0F172A] shadow-subtle border border-transparent',
    secondary:
      'bg-white text-[#0F172A] hover:bg-slate-50 active:bg-slate-100 border border-slate-300 shadow-subtle',
    outline:
      'bg-transparent text-[#0F172A] hover:bg-slate-100 active:bg-slate-200 border border-slate-300 hover:border-slate-400',
    ghost:
      'bg-transparent text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 active:bg-slate-200 border border-transparent',
    danger:
      'bg-danger text-white hover:bg-red-700 active:bg-red-800 shadow-subtle border border-transparent',
    success:
      'bg-success text-white hover:bg-emerald-800 active:bg-emerald-900 shadow-subtle border border-transparent',
  }

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2',
  }

  const combinedClasses = `${baseStyles} ${shapeStyles} ${variantStyles[variant] || variantStyles.primary} ${
    sizeStyles[size] || sizeStyles.md
  } ${className}`

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={combinedClasses}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  )
})

export default Button
