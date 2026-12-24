import React from 'react'
import { AlertCircle } from 'lucide-react'

export const Input = React.forwardRef(function Input(
  {
    label,
    error,
    helperText,
    required = false,
    leftIcon = null,
    rightIcon = null,
    className = '',
    id,
    type = 'text',
    disabled = false,
    ...props
  },
  ref
) {
  const generatedId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
  const errorId = error && generatedId ? `${generatedId}-error` : undefined

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={generatedId}
          className="text-xs font-semibold text-slate-700 select-none"
        >
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div
            className="absolute left-3 flex items-center pointer-events-none text-slate-400"
            aria-hidden="true"
          >
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={generatedId}
          type={type}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={`w-full text-sm bg-white text-[#0F172A] placeholder:text-slate-400 rounded-lg border transition-colors duration-150 py-2.5 px-3.5 focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed ${
            leftIcon ? 'pl-10' : ''
          } ${rightIcon || error ? 'pr-10' : ''} ${
            error
              ? 'border-danger focus:border-danger focus:ring-danger/15'
              : 'border-slate-300 hover:border-slate-400 focus:border-[#0369A1] focus:ring-[#0369A1]/15'
          } ${className}`}
          {...props}
        />

        {error && !rightIcon ? (
          <div
            className="absolute right-3 flex items-center pointer-events-none text-danger"
            aria-hidden="true"
          >
            <AlertCircle className="w-4 h-4" />
          </div>
        ) : (
          rightIcon && (
            <div className="absolute right-3 flex items-center text-slate-400">
              {rightIcon}
            </div>
          )
        )}
      </div>

      {error ? (
        <p id={errorId} className="text-xs text-danger font-medium flex items-center gap-1 mt-0.5">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-slate-500 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  )
})

export const Textarea = React.forwardRef(function Textarea(
  {
    label,
    error,
    helperText,
    required = false,
    className = '',
    id,
    rows = 3,
    disabled = false,
    ...props
  },
  ref
) {
  const generatedId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
  const errorId = error && generatedId ? `${generatedId}-error` : undefined

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={generatedId}
          className="text-xs font-semibold text-slate-700 select-none"
        >
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}

      <textarea
        ref={ref}
        id={generatedId}
        rows={rows}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={`w-full text-sm bg-white text-[#0F172A] placeholder:text-slate-400 rounded-lg border transition-colors duration-150 py-2.5 px-3.5 focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed resize-y ${
          error
            ? 'border-danger focus:border-danger focus:ring-danger/15'
            : 'border-slate-300 hover:border-slate-400 focus:border-[#0369A1] focus:ring-[#0369A1]/15'
        } ${className}`}
        {...props}
      />

      {error ? (
        <p id={errorId} className="text-xs text-danger font-medium mt-0.5">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-slate-500 mt-0.5">{helperText}</p>
      ) : null}
    </div>
  )
})

export default Input
