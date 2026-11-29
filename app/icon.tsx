import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0b1220', borderRadius: 14 }}>
        <span style={{ color: '#ffffff', fontSize: 44, fontWeight: 800, lineHeight: 1, marginTop: -2 }}>G</span>
        <span style={{ width: 10, height: 10, borderRadius: 5, background: '#0066ff', marginLeft: 1, marginTop: 22 }} />
      </div>
    ),
    size,
  );
}
