import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0b1220' }}>
        <span style={{ color: '#ffffff', fontSize: 120, fontWeight: 800, lineHeight: 1, marginTop: -6 }}>G</span>
        <span style={{ width: 26, height: 26, borderRadius: 13, background: '#0066ff', marginLeft: 4, marginTop: 62 }} />
      </div>
    ),
    size,
  );
}
