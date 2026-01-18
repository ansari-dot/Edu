import React, { forwardRef } from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}
export const Input = forwardRef<HTMLInputElement, InputProps>(({
  className = '',
  label,
  error,
  helperText,
  ...props
}, ref) => {
  return <div className="w-full">
        {label && <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {label}
          </label>}
        <input ref={ref} className={`
            w-full px-4 py-2.5 rounded-lg border bg-white text-gray-900 placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-offset-0 transition-all
            ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-primary focus:ring-primary/20 hover:border-gray-300'}
            ${className}
          `} {...props} />
        {error && <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
            {error}
          </p>}
        {!error && helperText && <p className="mt-1.5 text-sm text-gray-500">{helperText}</p>}
      </div>;
});
Input.displayName = 'Input';