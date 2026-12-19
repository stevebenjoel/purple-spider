'use client';
import { useRef } from 'react';
import Link from 'next/link';
import type { Action } from '@/lib/content';
export function NavMenu({
  mobile = false,
  items,
}: {
  mobile?: boolean;
  items: Action[];
}) {
  const details = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={details}
      className={mobile ? 'mobile-nav' : 'nav-dropdown'}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && details.current) {
          details.current.open = false;
          details.current.querySelector('summary')?.focus();
        }
      }}
    >
      <summary>{mobile ? 'Menu' : 'Our Businesses'}</summary>
      <nav aria-label={mobile ? 'Mobile navigation' : 'Business navigation'}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => {
              if (details.current) details.current.open = false;
            }}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
