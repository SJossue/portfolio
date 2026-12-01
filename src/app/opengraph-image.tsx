import { ImageResponse } from 'next/og';

import { siteConfig } from '@/lib/site';

export const alt = `${siteConfig.author} — Mechanical Design Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        backgroundColor: '#faf8f4',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 22,
          letterSpacing: 8,
          textTransform: 'uppercase',
          color: '#b4532a',
          fontFamily: 'monospace',
        }}
      >
        jossue.dev
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: 24,
          fontSize: 108,
          fontWeight: 800,
          color: '#1c1a17',
          lineHeight: 1.05,
        }}
      >
        Jossue Sarango
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: 28,
          fontSize: 36,
          color: '#6b665d',
          maxWidth: 900,
        }}
      >
        Mechanical design engineer building hardware that ships: CAD, GD&T, tolerance stack-ups, and
        FEA.
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: 48,
          gap: 16,
        }}
      >
        {['Projects', 'Experience', 'Education', 'Me'].map((label) => (
          <div
            key={label}
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: 999,
              border: '1px solid #e4e2de',
              color: '#6b665d',
              fontSize: 24,
              fontFamily: 'monospace',
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
