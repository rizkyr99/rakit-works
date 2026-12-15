import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

/** Share preview for WhatsApp, LinkedIn, X, etc. Next.js adds the og:image tags automatically. */
export const alt = 'Rakit Works: Merakit alat, brand, dan cara kerja';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const asset = (name: string) => readFile(path.join(process.cwd(), 'src/assets/og', name));

export default async function OgImage() {
  const [calSans, tera] = await Promise.all([asset('CalSans-Regular.ttf'), asset('tera.png')]);
  const teraSrc = `data:image/png;base64,${tera.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #18181A 0%, #0E0E0F 100%)',
          color: '#F5F5F6',
          fontFamily: 'Cal Sans',
        }}
      >
        {/* Soft light behind the screenshot */}
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: -80,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: 'radial-gradient(circle, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 65%)',
          }}
        />

        {/* Left: brand and message */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 560,
            padding: '64px 0 60px 72px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width="52" height="52" viewBox="0 0 32 32" fill="none">
              <path d="M5 6H25L22 10.5H2L5 6Z" fill="#F5F5F6" />
              <path d="M7.5 13.75H27.5L24.5 18.25H4.5L7.5 13.75Z" fill="#F5F5F6" />
              <path d="M10 21.5H30L27 26H7L10 21.5Z" fill="#F5F5F6" />
              <path d="M19.5 3.5L23.5 3.5L12.5 28.5L8.5 28.5L19.5 3.5Z" fill="#F5F5F6" stroke="#141415" strokeWidth="2" />
            </svg>
            <div style={{ fontSize: 38, letterSpacing: -0.5 }}>Rakit Works</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ fontSize: 64, lineHeight: 1.04, letterSpacing: -1.5 }}>
              Merakit alat, brand, dan cara kerja.
            </div>
            <div style={{ fontSize: 26, lineHeight: 1.35, color: '#A3A3A8', maxWidth: 440 }}>
              Untuk bisnis yang sedang tumbuh.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 26 }}>
            <div
              style={{
                display: 'flex',
                padding: '10px 18px',
                borderRadius: 14,
                background: '#F5F5F6',
                color: '#101010',
              }}
            >
              rakit.works
            </div>
          </div>
        </div>

        {/* Right: tilted Tera dashboard, zoomed on the stat cards so the numbers stay readable when small */}
        <div
          style={{
            position: 'absolute',
            left: 590,
            top: 96,
            width: 720,
            height: 560,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 18,
            overflow: 'hidden',
            background: '#FFFFFF',
            transform: 'rotate(-6deg)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.55)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 30, padding: '0 14px', background: '#EDEDEE' }}>
            <div style={{ width: 11, height: 11, borderRadius: 99, background: '#C0C2C4' }} />
            <div style={{ width: 11, height: 11, borderRadius: 99, background: '#C0C2C4' }} />
            <div style={{ width: 11, height: 11, borderRadius: 99, background: '#C0C2C4' }} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div style={{ display: 'flex', overflow: 'hidden', flex: 1 }}>
            {/* Offsets skip the sidebar and the page header, starting at the stat cards. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={teraSrc}
              width={1250}
              height={781}
              style={{ width: 1250, height: 781, marginLeft: -250, marginTop: -175 }}
              alt=""
            />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Cal Sans', data: calSans, style: 'normal', weight: 400 }] }
  );
}
