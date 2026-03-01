'use client';

import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
    variant?: 'primary' | 'outline';
}

export default function Button({
    children,
    className,
    isLoading,
    disabled,
    variant = 'primary',
    ...props
}: ButtonProps) {
    const variantStyles = variant === 'outline'
        ? 'bg-transparent border border-white/10 hover:bg-white/5'
        : 'gradient-btn';

    return (
        <button
            className={cn(variantStyles, 'group flex items-center justify-center gap-2', className)}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
            {!isLoading && children}
        </button>
    );
}
