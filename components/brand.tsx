import Image from 'next/image';
import Link from 'next/link';
import type { Lang } from '@/lib/content';

export default function Brand({ lang, logoSrc }: { lang: Lang; logoSrc?: string }) {
  return (
    <Link className={logoSrc ? 'brand brand-image' : 'brand'} href={`/${lang}`} aria-label="GALVZ Technologies">
      {logoSrc ? (
        <Image src={logoSrc} alt="" fill sizes="(max-width: 650px) 124px, 156px" unoptimized />
      ) : (
        <>
          <span>GALVZ<span className="brand-dot">.</span></span>
          <small>TECHNOLOGIES</small>
        </>
      )}
    </Link>
  );
}
