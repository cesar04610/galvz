import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'GALVZ Technologies — Tecnología que transforma negocios';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public', 'galvz-logo-light.png')).toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: 'linear-gradient(135deg, #0b1220 55%, #0b2a5c 100%)' }}>
        <img src={logo} width={356} height={117} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#ffffff', fontSize: 68, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1 }}>Tecnología que transforma negocios.</div>
          <div style={{ color: '#a3afc1', fontSize: 30, marginTop: 24 }}>Software a la medida, aplicaciones y soluciones inteligentes.</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', color: '#4d94ff', fontSize: 26, fontWeight: 700 }}>galvz.com.mx</div>
      </div>
    ),
    size,
  );
}
