import { ImageResponse } from 'next/og';

/** Share preview for WhatsApp, LinkedIn, X, etc. Next.js adds the og:image tags automatically. */
export const alt = 'Rakit Works: Tech, brand and business studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #F7F7F7 0%, #E6E6E8 100%)',
          color: '#101010',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
            <path d="M5 6H25L22 10.5H2L5 6Z" fill="#101010" />
            <path d="M7.5 13.75H27.5L24.5 18.25H4.5L7.5 13.75Z" fill="#101010" />
            <path d="M10 21.5H30L27 26H7L10 21.5Z" fill="#101010" />
            <path d="M19.5 3.5L23.5 3.5L12.5 28.5L8.5 28.5L19.5 3.5Z" fill="#101010" stroke="#F7F7F7" strokeWidth="2" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>Rakit Works</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 980 }}>
            Merakit alat, brand, dan cara kerja untuk bisnis yang tumbuh.
          </div>
          <div style={{ fontSize: 30, color: '#575757', maxWidth: 900 }}>
            Dari aplikasi yang dipakai tim setiap hari, sampai brand yang diingat pelanggan.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#575757' }}>
          <span>Teknologi · Brand · Operasional</span>
          <span>rakit.works</span>
        </div>
      </div>
    ),
    size
  );
}
