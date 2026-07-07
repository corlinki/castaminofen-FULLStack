import { INestApplication } from '@nestjs/common';

const GITHUB_DEV_ORIGIN_PATTERN = /^https?:\/\/([a-z0-9-]+\.)*app\.github\.dev$/i;
const LOCALHOST_ORIGIN_PATTERN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

function buildAllowedOrigins(): string[] {
  const configured = process.env.CORS_ALLOWED_ORIGINS;
  if (!configured) return [];

  return configured
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function isAllowedOrigin(origin: string | undefined, allowedOrigins: string[]): boolean {
  if (!origin) return true;

  if (allowedOrigins.length > 0) {
    return allowedOrigins.includes(origin);
  }

  return GITHUB_DEV_ORIGIN_PATTERN.test(origin) || LOCALHOST_ORIGIN_PATTERN.test(origin);
}

export function configureCors(app: INestApplication) {
  const allowedOrigins = buildAllowedOrigins();

  app.enableCors({
    origin: (origin, callback) => {
      if (isAllowedOrigin(origin, allowedOrigins)) {
        callback(null, true);
        return;
      }

      callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });
}
