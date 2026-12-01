import type { ReactNode } from 'react';
import { whatsappUrl } from '../config';
export function Quote({ children = 'Solicitar orçamento', subject, className = '' }: { children?: ReactNode; subject?: string; className?: string }) {
  return <a className={`btn ${className}`} href={whatsappUrl(subject)} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true"> ↗</span><span className="sr-only"> (abre no WhatsApp em nova aba)</span></a>;
}
export function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (abre em nova aba)</span></a>;
}
