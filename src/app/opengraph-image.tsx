import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { site } from '@/lib/content';
export const alt = site.headline;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image() {
  const logo = await readFile(
    join(process.cwd(), 'public/brand/purple-spider-light.jpeg'),
  );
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
      {/* ImageResponse renders an embedded image directly, without the Next.js image optimiser. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/jpeg;base64,${logo.toString('base64')}`}
        alt="PurpleSpider Company Limited"
        width={298}
        height={120}
        style={{ marginBottom: 36 }}
      />
      <div
        style={{
          fontSize: 70,
          lineHeight: 1.15,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <span>Powering fleets.</span>
        <span>Energising estates.</span>
      </div>
      <div style={{ fontSize: 26, marginTop: 36 }}>
        CNG for transport and residential power.
      </div>
    </div>,
    size,
  );
}
