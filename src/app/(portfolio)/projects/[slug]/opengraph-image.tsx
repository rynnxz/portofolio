import { ImageResponse } from 'next/og';
import profileJson from '../../../../../profile.json';
import { getSiteUrl } from '@/lib/seo/site-config';

export const runtime = 'edge';
export const alt = 'Detail Proyek | Akbar Riansyah';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const project = profileJson.projects.find((p) => p.slug === params.slug);
  const siteHost = getSiteUrl().replace(/^https?:\/\//, '');

  const title = project?.name || 'Proyek Portofolio';
  const status = project?.status_label || 'Portfolio';
  const description =
    project?.description ||
    'Detail proyek pengembangan perangkat lunak oleh Akbar Riansyah.';
  const techList = (project?.technologies || []).slice(0, 5);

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
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              width="56"
              height="56"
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
            <span style={{ fontSize: '20px', color: '#A8A69D' }}>
              Akbar Riansyah / {siteHost}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              backgroundColor: '#B08A48',
              color: '#171716',
              padding: '8px 18px',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            {status}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '68px',
              fontWeight: 700,
              lineHeight: 1.08,
              color: '#E8E0D0',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '26px',
              color: '#A8A69D',
              lineHeight: 1.45,
              maxWidth: '960px',
            }}
          >
            {description}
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
            color: '#B08A48',
          }}
        >
          <div style={{ display: 'flex', gap: '14px' }}>
            {techList.map((tech) => (
              <span
                key={tech}
                style={{
                  border: '1px solid #77766F',
                  padding: '6px 14px',
                  color: '#E8E0D0',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
          <span style={{ color: '#A8A69D' }}>/projects/{params.slug}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
