import { cn } from '@/lib/utils';
import type { HTMLAttributes, ReactNode } from 'react';

type MotionLevel = 'none' | 'sm' | 'md' | 'lg';

const delayMap: Record<MotionLevel, string> = {
    none: 'motion-delay-0',
    sm: 'motion-delay-100',
    md: 'motion-delay-200',
    lg: 'motion-delay-300',
};

type FadeInProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
    delay?: MotionLevel;
};

export function FadeInSection({ children, className, delay = 'none', ...props }: FadeInProps) {
    return (
        <div className={cn('motion-fade-up motion-safe:opacity-0 motion-safe:animate-in', delayMap[delay], className)} {...props}>
            {children}
        </div>
    );
}

type StaggerProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
};

export function StaggerGroup({ children, className, ...props }: StaggerProps) {
    return (
        <div className={cn('motion-stagger', className)} {...props}>
            {children}
        </div>
    );
}

type HoverLiftProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
};

export function HoverLiftCard({ children, className, ...props }: HoverLiftProps) {
    return (
        <div className={cn('motion-hover-lift transition-all duration-300', className)} {...props}>
            {children}
        </div>
    );
}
