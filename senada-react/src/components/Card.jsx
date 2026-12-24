import React from 'react'

export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden ${
        hover ? 'transition-all duration-150 hover:border-slate-300 hover:shadow-md' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  title,
  subtitle,
  action,
  children,
  className = '',
  ...props
}) {
  return (
    <div
      className={`px-6 py-4 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white ${className}`}
      {...props}
    >
      {children ? (
        children
      ) : (
        <>
          <div>
            {title && (
              <h3 className="text-base font-semibold text-[#0F172A] tracking-tight font-heading">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          {action && <div className="flex items-center gap-2 shrink-0">{action}</div>}
        </>
      )}
    </div>
  )
}

export function CardBody({ children, className = '', noPadding = false, ...props }) {
  return (
    <div className={`${noPadding ? '' : 'p-6'} ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className = '', ...props }) {
  return (
    <div
      className={`px-6 py-3.5 bg-slate-50 border-t border-slate-200/80 flex items-center justify-end gap-3 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
