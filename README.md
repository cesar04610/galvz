# GALVZ Technologies

Sitio corporativo bilingüe construido con Next.js, TypeScript y PostgreSQL. RUTEX y Shiftrack se presentan como proyectos en evolución.

## Desarrollo local

Requisitos: Node.js 20 o posterior, npm y PostgreSQL. Copia `.env.example` a `.env` y configura `DATABASE_URL`; no compartas credenciales. La variable `NEXT_PUBLIC_WHATSAPP_NUMBER` usa el formato internacional sin signos; si no se establece, el botón se oculta.

```sh
npm ci
npx prisma migrate deploy
npm run dev
```

Abrir `/es` o `/en`. El formulario necesita una base PostgreSQL accesible; sin ella informa un error. Las solicitudes se guardan en la tabla `Lead`. Las notificaciones son opcionales mediante Resend: configura `RESEND_API_KEY`, `NOTIFICATION_FROM` (remitente verificado) y `NOTIFICATION_TO`. Sin las tres variables no se envían correos. No hay panel para consultar solicitudes todavía. Para consultar los registros de forma local se puede usar `npx prisma studio` con acceso autorizado a la base.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Los textos legales son borradores y deben revisarse antes del lanzamiento. El encabezado y el pie usan una recreación del logo basada en la referencia compartida. Para actualizarla, sustituye `public/galvz-logo.png` por el archivo definitivo y vuelve a compilar. Ver [DEPLOYMENT.md](DEPLOYMENT.md) para Railway y pendientes de publicación.
