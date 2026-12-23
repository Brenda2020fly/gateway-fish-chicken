import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'default'|'outline'|'ghost'; size?: 'default'|'sm'|'lg'|'icon'; asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement,ButtonProps>(({className,variant='default',size='default',asChild=false,...props},ref)=>{const Comp=asChild?Slot:'button';return <Comp ref={ref} className={cn('inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gw-gold disabled:pointer-events-none disabled:opacity-50',size==='default'&&'h-10 px-4 py-2',size==='sm'&&'h-9 px-3',size==='lg'&&'h-12 px-6',size==='icon'&&'h-10 w-10',variant==='default'&&'bg-gw-rust text-gw-cream hover:bg-gw-rust/90',variant==='outline'&&'border border-current bg-transparent hover:bg-black/5',variant==='ghost'&&'bg-transparent hover:bg-black/5',className)} {...props}/>});
Button.displayName='Button';
