import React from 'react';

export interface SyraButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'glass' | 'social';
    icon?: React.ReactNode;
    loading?: boolean;
}

export const SyraButton: React.FC<SyraButtonProps> = ({
    children,
    variant = 'primary',
    icon,
    loading = false,
    className = '',
    disabled,
    ...props
}) => {
    const baseStyles = `
    px-6 py-3 font-bold text-sm uppercase tracking-[0.1em] 
    transition-all duration-300 
    disabled:opacity-50 disabled:cursor-not-allowed
    flex items-center justify-center gap-2
  `;

    const variants = {
        primary: `
      bg-black text-white rounded-full
      hover:scale-105 hover:shadow-lg
      active:scale-95
    `,
        secondary: `
      bg-white text-black rounded-full
      hover:opacity-90
      active:scale-95
    `,
        glass: `
      bg-white/12 text-white rounded-full backdrop-blur-md
      border border-white/25
      hover:bg-white/18 hover:border-white/40 hover:-translate-y-0.5
      active:translate-y-0
    `,
        social: `
      bg-white/5 text-white rounded-full backdrop-blur-md
      border border-white/20
      hover:bg-white/10 hover:border-white/30
      active:scale-95
    `,
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            style={{ fontFamily: 'Inter, sans-serif' }}
            disabled={disabled || loading}
            {...props}
        >
            {loading && (
                <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                </svg>
            )}
            {icon && !loading && icon}
            {children}
        </button>
    );
};
