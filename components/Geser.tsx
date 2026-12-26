'use client';
import type { ReactNode } from 'react';
import { useT } from '@/lib/bahasa';

/** Baris yang bisa digeser ke samping. */
export default function Geser({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="scroll" tabIndex={0} role="group" aria-label={useT()(label)}>
      {children}
    </div>
  );
}
