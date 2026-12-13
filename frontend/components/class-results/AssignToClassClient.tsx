'use client';

import { useEffect, useRef } from 'react';
import { mountAssign, type AssignOptions } from '@/lib/class-results/assign-widget';

/** Mounts the framework-free "Assign to my class" button (lib/class-results/assign-widget.ts). Rendered by AssignToClass.tsx only while class links are switched on. */
export default function AssignToClassClient(props: AssignOptions & { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { className, ...o } = props;
  const key = JSON.stringify(o);
  useEffect(() => {
    if (!ref.current) return undefined;
    const w = mountAssign(ref.current, JSON.parse(key) as AssignOptions);
    return () => w.destroy();
  }, [key]);
  // the server already rendered the button's words, so the row does not jump when the script mounts
  return (
    <div ref={ref} className={className} data-lcs-assign={o.pageRef}>
      <button type="button" className="lcsa-ssr" disabled aria-hidden="true" style={{ minHeight: o.compact ? 40 : 44, visibility: 'hidden' }}>
        {o.ui.assignBtn}
      </button>
    </div>
  );
}
