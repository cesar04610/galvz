# Despliegue en Railway

1. Conectar el repositorio al servicio web. Usar Node.js 20 o posterior.
2. Conectar una base PostgreSQL y configurar `DATABASE_URL` con la referencia privada del servicio. No publicar el valor.
3. Configurar `NEXT_PUBLIC_SITE_URL=https://galvz.com.mx` y `NEXT_PUBLIC_WHATSAPP_NUMBER=526251048054`. Las variables NEXT_PUBLIC se incorporan durante la compilación.
4. Instalar con `npm ci`, compilar con `npm run build` y ejecutar `npm run db:deploy && npm start`. Asegurar que las migraciones se ejecuten antes de recibir tráfico. Next respeta `PORT` de Railway. El endpoint `/api/health` comprueba que el proceso responde, no la conexión a PostgreSQL.
5. En Railway agregar el dominio personalizado y seguir los registros DNS exactos que Railway indique. En Akky configurar esos registros sin sobrescribir otros existentes. Esperar la propagación y verificar HTTPS.
6. Probar el envío y comprobar el registro en la base de datos. Para recibir avisos configura Resend con `RESEND_API_KEY`, `NOTIFICATION_FROM` (remitente verificado) y `NOTIFICATION_TO`. Prueba la entrega tras configurar el servicio. El guardado no se revierte si falla la notificación; revisa los registros del servicio y la base de datos.

Antes de publicar: confirmar la recreación del logotipo o sustituirla por el archivo definitivo, revisar los textos legales, definir conservación y procedimiento de derechos, verificar despliegue y protección contra abuso. El límite de solicitudes en memoria es por proceso y se reinicia: para producción con múltiples instancias usar una protección compartida confiable o la protección del proveedor. No se ha validado Railway ni DNS desde este entorno.
