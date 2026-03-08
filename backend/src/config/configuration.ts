/**
 * Application configuration factory
 * Provides typed access to environment variables
 */
export const configuration = () => ({
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: parseInt(process.env.PORT ?? '3000', 10),

    database: {
        uri: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/desk-db',
    },

    jwt: {
        secret: process.env.JWT_SECRET ?? 'default-jwt-secret-change-in-production',
        expiresIn: process.env.JWT_EXPIRE ?? '24h',
        refreshSecret: process.env.JWT_REFRESH_SECRET ?? 'refresh-secret-change-in-production',
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRE ?? '7d',
    },

    microsoftConfig: {
        clientId: process.env.MICROSOFT_ENTRA_CLIENT_ID as string,
        clientSecret: process.env.MICROSOFT_ENTRA_SECRET as string,
        tenantId: process.env.MICROSOFT_ENTRA_TENANT_ID as string,
        redirectUri: process.env.MICROSOFT_ENTRA_REDIRECT_URL as string,
        authority: 'https://login.microsoftonline.com',
        tokenUrl: (tenantId: string) =>
            `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
        scope:
            'openid profile email offline_access User.Read Chat.Read Chat.ReadWrite ChatMessage.Send',
    },
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax' as const,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        refreshMaxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        domain: process.env.COOKIE_DOMAIN,
    },

    smtp: {
        host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT ?? '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        user: process.env.SMTP_USER ?? '',
        password: process.env.SMTP_PASSWORD ?? '',
        fromEmail: process.env.FROM_EMAIL ?? 'noreply@company.com',
        fromName: process.env.FROM_NAME ?? 'Company HRMS',
    },

    frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:4200',

    apiBaseUrl: process.env.API_BASE_URL ?? `http://localhost:${process.env.PORT ?? '3000'}`,

    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? '900000', 10),
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS ?? '100', 10),
    },
    ciNotifications: {
        encryptionKey: process.env.CI_NOTIFICATIONS_ENCRYPTION_KEY as string,
    },
    admin: {
        email: process.env.ADMIN_EMAIL ?? 'admin@company.com',
        password: process.env.ADMIN_PASSWORD ?? 'Admin@123456',
        name: process.env.ADMIN_NAME ?? 'System Administrator',
        employeeId: process.env.ADMIN_EMPLOYEE_ID ?? 'ADMIN001',
    },
});

/**
 * Configuration type inference
 */
export type AppConfiguration = ReturnType<typeof configuration>;
export type DatabaseConfiguration = AppConfiguration['database'];
export type JwtConfiguration = AppConfiguration['jwt'];
export type CookieConfiguration = AppConfiguration['cookie'];
export type SmtpConfiguration = AppConfiguration['smtp'];
export type RateLimitConfiguration = AppConfiguration['rateLimit'];
