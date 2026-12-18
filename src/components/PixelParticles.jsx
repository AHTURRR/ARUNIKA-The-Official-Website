import React, { useMemo } from 'react';

// Daun jatuh (siang/sore) atau kunang-kunang (malam) dalam bentuk piksel.
export default function PixelParticles({ mode, count = 18 }) {
  const parts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        top: 8 + Math.random() * 70,
        delay: -Math.random() * 14,
        dur: 9 + Math.random() * 9,
        size: [4, 5, 6, 8][i % 4],
        drift: (Math.random() * 2 - 1).toFixed(2)
      })),
    [count]
  );

  return (
    <div className={`particles particles-${mode}`} aria-hidden="true">
      {parts.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            top: mode === 'malam' ? `${p.top}%` : undefined,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${mode === 'malam' ? p.dur / 2 : p.dur}s`,
            '--drift': p.drift
          }}
        />
      ))}
    </div>
  );
}
