import Image from 'next/image';
import Link from 'next/link';
import type { Lang } from '@/lib/content';

type BrandProps = { lang: Lang; logoSrc?: string; logoLightSrc?: string; tone?: 'auto' | 'light' };

export default function Brand({ lang, logoSrc, logoLightSrc, tone = 'auto' }: BrandProps) {
  const sizes = '(max-width: 650px) 124px, 156px';
  const darkLogo = tone === 'light' && logoLightSrc ? undefined : logoSrc;
  return (
    <Link className={logoSrc ? `brand brand-image brand-${tone}` : 'brand'} href={`/${lang}`} aria-label="GALVZ Technologies">
      {logoSrc ? (
        <>
          {darkLogo && <Image className="logo-dark" src={darkLogo} alt="" fill sizes={sizes} unoptimized />}
          {logoLightSrc && <Image className="logo-light" src={logoLightSrc} alt="" fill sizes={sizes} unoptimized />}
        </>
      ) : (
        <>
          <span>GALVZ<span className="brand-dot">.</span></span>
          <small>TECHNOLOGIES</small>
        </>
      )}
    </Link>
  );
}
