'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

export function HeroBackdrop({ children }: { children: ReactNode }) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const observer = new ResizeObserver(([entry]) => setHeight(entry!.contentRect.height));
    observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  const pinned = height !== null;

  return (
    <div className="absolute inset-0" ref={slotRef}>
      <div
        className={
          pinned
            ? 'fixed inset-x-0 top-(--site-header-height) h-(--backdrop-h) lg:absolute lg:inset-0 lg:h-auto'
            : 'absolute inset-0'
        }
        style={pinned ? ({ '--backdrop-h': `${height}px` } as CSSProperties) : undefined}
      >
        {children}
      </div>
    </div>
  );
}
