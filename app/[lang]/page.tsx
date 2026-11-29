import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Site from '@/components/site';
import { content, type Lang } from '@/lib/content';
export function generateStaticParams() { return [{lang:'es'},{lang:'en'}]; }
export async function generateMetadata({params}:{params:Promise<{lang:string}>}):Promise<Metadata> { const {lang}=await params; if(lang !== 'es' && lang !== 'en') return {}; return {title:lang==='es'?'Tecnología que transforma negocios':'Technology that transforms businesses', description:content[lang].intro, alternates:{canonical:`/${lang}`,languages:{es:'/es',en:'/en'}}}; }
export default async function Page({params}:{params:Promise<{lang:string}>}) { const {lang}=await params; if(lang !== 'es' && lang !== 'en') notFound(); return <Site lang={lang as Lang}/>; }
