import React, { useEffect } from 'react'
import { X } from 'lucide-react'

export function Modal({
  isOpen = false,
  onClose,
  children,
  size = 'md',
  closeOnOverlayClick = true,
  className = '',
}) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen && onClose) {
        onClose()
      }
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizeStyles = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl',
  }[size] || 'max-w-lg'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs transition-opacity"
        onClick={() => closeOnOverlayClick && onClose && onClose()}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-full bg-white rounded-xl border border-slate-200 shadow-modal overflow-hidden z-10 ${sizeStyles} ${className}`}
      >
        {children}
      </div>
    </div>
  )
}

export function ModalHeader({
  title,
  subtitle,
  onClose,
  children,
  className = '',
}) {
  return (
    <div
      className={`px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-white ${className}`}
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
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-[#0F172A] p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]/35"
              aria-label="Tutup dialog"
              title="Tutup dialog"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </>
      )}
    </div>
  )
}

export function ModalBody({ children, className = '', ...props }) {
  return (
    <div className={`p-6 max-h-[75vh] overflow-y-auto ${className}`} {...props}>
      {children}
    </div>
  )
}

export function ModalFooter({ children, className = '', ...props }) {
  return (
    <div
      className={`px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Modal
