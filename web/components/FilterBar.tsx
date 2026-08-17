'use client';

import { useState } from 'react';
import clsx from 'clsx';
import { CATEGORIES } from '@/lib/categories';
import type { NightlifeCategory } from '@/lib/types';

interface FilterBarProps {
  value: NightlifeCategory;
  onChange: (v: NightlifeCategory) => void;
}

export default function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <div role="tablist" aria-label="Nightlife category" className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => {
        const active = cat.id === value;
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(cat.id)}
            className={clsx(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all',
              active
                ? 'border-neon-copper bg-neon-copper text-ink-950 shadow-glow'
                : 'border-ink-700 bg-ink-900/60 text-muted hover:border-neon-copper/60 hover:text-white'
            )}
          >
            <span aria-hidden>{cat.emoji}</span>
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

/** Uncontrolled convenience wrapper for pages that just need internal state. */
export function StatefulFilterBar({
  defaultValue = 'bars',
  onChange
}: {
  defaultValue?: NightlifeCategory;
  onChange?: (v: NightlifeCategory) => void;
}) {
  const [value, setValue] = useState<NightlifeCategory>(defaultValue);
  return (
    <FilterBar
      value={value}
      onChange={(v) => {
        setValue(v);
        onChange?.(v);
      }}
    />
  );
}
