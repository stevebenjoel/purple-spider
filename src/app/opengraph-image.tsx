import { ImageResponse } from 'next/og';
import { site } from '@/lib/content';
export const alt = site.headline;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: '#281139',
        color: '#fcfaf7',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 70,
      }}
    >
      <div style={{ fontSize: 24, letterSpacing: 4, marginBottom: 65 }}>
        PURPLE SPIDER CONGLOMERATE
      </div>
      <div
        style={{
          fontSize: 76,
          lineHeight: 1.15,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <span>Powering fleets.</span>
        <span>Energising estates.</span>
      </div>
      <div style={{ fontSize: 26, marginTop: 55 }}>
        CNG for transport and residential power.
      </div>
    </div>,
    size,
  );
}
