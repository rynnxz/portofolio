import { ImageResponse } from 'next/og';
import { getSiteUrl } from '@/lib/seo/site-config';

export const runtime = 'edge';
export const alt = 'Akbar Riansyah (rynnxz) | Software Developer Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const siteHost = getSiteUrl().replace(/^https?:\/\//, '');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#171716',
          color: '#E8E0D0',
          padding: '56px 64px',
          border: '12px solid #262522',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              width="68"
              height="68"
              fill="none"
            >
              <path
                d="M10 3 H54 L61 10 V54 L54 61 H10 L3 54 V10 Z"
                fill="#1F1F1D"
                stroke="#B08A48"
                strokeWidth="2.4"
              />
              <path
                d="M12.5 46 L22 18 L31.5 46"
                stroke="#E8E0D0"
                strokeWidth="3.6"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <line
                x1="16.2"
                y1="36.5"
                x2="27.8"
                y2="36.5"
                stroke="#B08A48"
                strokeWidth="2.8"
                strokeLinecap="square"
              />
              <path
                d="M35.5 46 V18 H44.2 C48.8 18 51.5 20.8 51.5 25.3 C51.5 29.8 48.8 32.6 44.2 32.6 H35.5"
                stroke="#E8E0D0"
                strokeWidth="3.6"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M42.8 32.6 L51.5 46"
                stroke="#B08A48"
                strokeWidth="3.6"
                strokeLinecap="square"
              />
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '20px',
                  color: '#B08A48',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                THE MECHANICAL MIND
              </span>
              <span style={{ fontSize: '18px', color: '#A8A69D', marginTop: '4px' }}>
                {siteHost}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              border: '1px solid #B08A48',
              padding: '8px 18px',
              fontSize: '18px',
              color: '#B08A48',
            }}
          >
            Indonesia
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '74px',
              fontWeight: 700,
              lineHeight: 1.05,
              color: '#E8E0D0',
            }}
          >
            Akbar Riansyah
          </div>
          <div
            style={{
              fontSize: '30px',
              color: '#B08A48',
              fontWeight: 600,
            }}
          >
            Developer Web, Flutter, AI/Computer Vision &amp; IoT
          </div>
          <div
            style={{
              fontSize: '22px',
              color: '#A8A69D',
              lineHeight: 1.45,
              maxWidth: '920px',
            }}
          >
            Mahasiswa Teknologi Rekayasa Perangkat Lunak (TRPL) di Politeknik Wilmar Bisnis
            Indonesia. Membangun AKURA POS, TANI SIAGA, SoilSense, dan inisiatif Arrienty.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #3A3935',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#A8A69D',
          }}
        >
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Next.js</span>
            <span>/</span>
            <span>Flutter</span>
            <span>/</span>
            <span>YOLO</span>
            <span>/</span>
            <span>ESP32</span>
            <span>/</span>
            <span>Three.js</span>
          </div>
          <span style={{ color: '#E8E0D0' }}>@rynnxz</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
