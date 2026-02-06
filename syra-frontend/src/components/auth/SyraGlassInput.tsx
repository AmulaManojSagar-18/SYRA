import React, { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    showPasswordToggle?: boolean;
    variant?: 'light' | 'dark';
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
    ({ label, error, showPasswordToggle, type, className = '', variant = 'dark', ...props }, ref) => {
        const [showPassword, setShowPassword] = useState(false);
        const inputType = showPasswordToggle && showPassword ? 'text' : type;

        const isLight = variant === 'light';

        return (
            <div className="w-full">
                {label && (
                    <label
                        className={`block mb-2 text-xs tracking-[0.3em] uppercase ${isLight ? 'text-black/70' : 'text-white/70'
                            }`}
                        style={{ fontFamily: 'Space Mono, monospace' }}
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    <input
                        ref={ref}
                        type={inputType}
                        className={`
              w-full px-6 py-3 rounded-full
              bg-white/5 backdrop-blur-md
              border transition-all duration-300
              ${error
                                ? 'border-red-500 animate-shake'
                                : isLight
                                    ? 'border-white/20 focus:border-white/40'
                                    : 'border-white/20 focus:border-white/40'
                            }
              ${isLight ? 'text-black placeholder:text-black/50' : 'text-white placeholder:text-white/50'}
              focus:outline-none focus:ring-0 focus:scale-[1.02]
              ${className}
            `}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        {...props}
                    />
                    {showPasswordToggle && (
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className={`absolute right-4 top-1/2 -translate-y-1/2 ${isLight ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'
                                } transition-colors`}
                            tabIndex={-1}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    )}
                </div>
                {error && (
                    <p className="mt-2 text-sm text-red-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

GlassInput.displayName = 'GlassInput';
