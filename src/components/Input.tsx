'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    type?: string;
}

export default function Input({ label, error, type = 'text', className, ...props }: InputProps) {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div className="space-y-2 w-full animate-fade-in group">
            <label className="text-sm font-medium text-gray-300 group-focus-within:text-purple-400 transition-colors">
                {label}
            </label>
            <div className="relative">
                <input
                    type={inputType}
                    className={cn('glass-input pr-12', error && 'border-red-500/50 focus:ring-red-500/20', className)}
                    {...props}
                />
                {isPassword && (
                    <div className="absolute right-4 inset-y-0 flex items-center">
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-gray-400 hover:text-white transition-colors mb-1"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                )}
            </div>
            {error && <p className="text-xs text-red-400 italic mt-1">{error}</p>}
        </div>
    );
}
