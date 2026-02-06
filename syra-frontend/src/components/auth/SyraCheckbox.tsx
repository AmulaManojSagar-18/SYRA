import React from 'react';
import { Check } from 'lucide-react';

export interface SyraCheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: React.ReactNode;
    variant?: 'light' | 'dark';
}

export const SyraCheckbox: React.FC<SyraCheckboxProps> = ({
    checked,
    onChange,
    label,
    variant = 'dark'
}) => {
    const isLight = variant === 'light';

    return (
        <label className="flex items-center gap-2 cursor-pointer group">
            <div className="relative">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    className="sr-only"
                />
                <div
                    className={`
            w-5 h-5 rounded border-2 transition-all duration-300
            flex items-center justify-center
            ${checked
                            ? 'bg-red-600 border-red-600'
                            : isLight
                                ? 'bg-white/5 border-black/20 group-hover:border-black/40'
                                : 'bg-white/5 border-white/20 group-hover:border-white/40'
                        }
          `}
                >
                    {checked && <Check size={14} className="text-white" strokeWidth={3} />}
                </div>
            </div>
            {label && (
                <span
                    className={`text-sm ${isLight ? 'text-black/80' : 'text-white/80'}`}
                    style={{ fontFamily: 'Inter, sans-serif' }}
                >
                    {label}
                </span>
            )}
        </label>
    );
};
