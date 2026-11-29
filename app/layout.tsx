import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://galvz.com.mx'), title:{default:'GALVZ Technologies | Tecnología que transforma negocios',template:'%s | GALVZ Technologies'}, description:'Software a la medida, aplicaciones y soluciones inteligentes para empresas.', openGraph:{type:'website',siteName:'GALVZ Technologies',title:'GALVZ Technologies',description:'Tecnología que transforma negocios.'} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="es" suppressHydrationWarning><body>{children}</body></html>; }
