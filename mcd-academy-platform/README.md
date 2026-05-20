# MCD Academy Platform

MVP funcional de una plataforma educativa para usuarios de My Crypto Dreams.

## Incluye

- Home institucional con propuesta de valor MCD Academy.
- Biblioteca de modulos y lecciones con contenido mixto (publico/privado).
- Login propio (separado de My Crypto Dreams) usando cookies de sesion.
- Dashboard con progreso de lecciones y acceso a certificado.
- Vista de leccion con reproductor YouTube y control de completado.
- Panel admin (modo MVP) para carga de borradores de nuevas lecciones.
- Stub de suscripciones (`/api/checkout`) listo para conectar Stripe.
- Stub de recordatorios (`/api/reminders/run`) listo para conectar email + cron.

## Ejecutar

```bash
npm run dev
```

Abrir en `http://localhost:3000`.

## Accesos de prueba

- Usuario normal: cualquier email valido.
- Admin: email terminado en `@mcdadmin.com`.
- Usuario no suscripto (para probar bloqueos): email que contenga `trial`.

## Rutas principales

- `/` Home
- `/academia` Biblioteca
- `/login` Acceso
- `/dashboard` Panel del alumno
- `/suscripcion` Planes y checkout MVP
- `/admin` Panel administrador
- `/certificado` Certificado de avance

## Integraciones pendientes para produccion

- Reemplazar login MVP por SSO con My Crypto Dreams.
- Conectar checkout real en `src/app/api/checkout/route.ts`.
- Persistir progreso y contenido en base de datos.
- Conectar proveedor de email y ejecutar cron sobre `src/app/api/reminders/run/route.ts`.
