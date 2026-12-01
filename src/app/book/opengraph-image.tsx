import { ImageResponse } from 'next/og';

import { siteConfig } from '@/lib/site';

export const alt = `Book a call with ${siteConfig.author}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function BookOgImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        backgroundColor: '#ffffff',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 22,
          letterSpacing: 8,
          textTransform: 'uppercase',
          color: '#b4532a',
          fontFamily: 'monospace',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 12,
            height: 12,
            borderRadius: 999,
            backgroundColor: '#b4532a',
          }}
        />
        Book a call
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: 28,
          fontSize: 120,
          fontWeight: 800,
          color: '#1c1a17',
          lineHeight: 1.0,
        }}
      >
        Book a call
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: 28,
          fontSize: 34,
          color: '#6b665d',
          maxWidth: 880,
        }}
      >
        Pick a time with {siteConfig.author}. Instant confirmation, calendar invite in your inbox —
        no Calendly.
      </div>
      <div style={{ display: 'flex', marginTop: 48, gap: 16 }}>
        {[
          ['Intro Call', '#b4532a'],
          ['Project Chat', '#b4532a'],
          ['Mentoring', '#b4532a'],
        ].map(([label, color]) => (
          <div
            key={label}
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: 999,
              border: '1px solid #e4e2de',
              color,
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
