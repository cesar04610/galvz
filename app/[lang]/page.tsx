import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Site from '@/components/site';
import { content } from '@/lib/content';
export function generateStaticParams() { return [{lang:'es'},{lang:'en'}]; }
export async function generateMetadata({params}:{params:Promise<{lang:string}>}):Promise<Metadata> { const {lang}=await params; if(lang !== 'es' && lang !== 'en') return {}; return {title:lang==='es'?'Tecnología que transforma negocios':'Technology that transforms businesses', description:content[lang].intro, alternates:{canonical:`/${lang}`,languages:{es:'/es',en:'/en'}}}; }
export default async function Page({params}: {params: Promise<{lang: string}>}) {
  const {lang} = await params;
  if (lang !== 'es' && lang !== 'en') notFound();

  const logoFile = ['galvz-logo.png', 'galvz-logo.svg', 'galvz-logo.jpg'].find(
    (file) => existsSync(join(process.cwd(), 'public', file)),
  );
  const logoLightFile = ['galvz-logo-light.png', 'galvz-logo-light.svg'].find(
    (file) => existsSync(join(process.cwd(), 'public', file)),
  );
  return (
    <Site
      lang={lang}
      logoSrc={logoFile ? `/${logoFile}` : undefined}
      logoLightSrc={logoFile && logoLightFile ? `/${logoLightFile}` : undefined}
    />
  );
}
