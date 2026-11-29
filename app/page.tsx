'use client';
import { useEffect } from 'react';
import Link from 'next/link';
export default function Home() { useEffect(()=>{ const preferred=localStorage.getItem('galvz-language'); window.location.replace(preferred==='en'?'/en':'/es'); },[]); return <p><Link href="/es">Español</Link> · <Link href="/en">English</Link></p>; }
