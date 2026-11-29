import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { leadSchema } from '@/lib/validation';
const globalDb = globalThis as unknown as { prisma?: PrismaClient; attempts?: Map<string, number[]> };
const attempts = globalDb.attempts ??= new Map<string, number[]>();
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({error:'origin'}, {status:403});
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  for (const [key, times] of attempts) if (!times.some(t => now - t < 600000)) attempts.delete(key);
  const recent = (attempts.get(ip) || []).filter(t => now - t < 600000);
  if (recent.length >= 5) return NextResponse.json({error:'rate_limit'}, {status:429});
  attempts.set(ip, [...recent, now]);
  if (Number(request.headers.get('content-length') || 0) > 12000) return NextResponse.json({error:'invalid'}, {status:413});
  try {
    const body = await request.text();
    if (body.length > 12000) return NextResponse.json({error:'invalid'}, {status:413});
    const data = leadSchema.safeParse(JSON.parse(body));
    if (!data.success) return NextResponse.json({error:'invalid'}, {status:400});
    const { consent: _consent, website: _website, ...lead } = data.data;
    void _consent; void _website;
    const prisma = globalDb.prisma ??= new PrismaClient();
    const saved = await prisma.lead.create({data: {...lead, privacyVersion:'draft-2026-11'}});
    if (process.env.RESEND_API_KEY && process.env.NOTIFICATION_FROM && process.env.NOTIFICATION_TO) {
      try {
        const response = await fetch('https://api.resend.com/emails', {method:'POST', headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type':'application/json'}, body:JSON.stringify({from:process.env.NOTIFICATION_FROM, to:[process.env.NOTIFICATION_TO], subject:'Nueva solicitud en GALVZ', text:`Se recibió una solicitud. Identificador: ${saved.id}. Consulta la base de datos autorizada para revisarla.`}), signal:AbortSignal.timeout(5000)});
        if (!response.ok) console.error('Notification delivery failed');
      } catch { console.error('Notification delivery failed'); }
    }
    return NextResponse.json({ok:true}, {status:201});
  } catch { return NextResponse.json({error:'unavailable'}, {status:503}); }
}
