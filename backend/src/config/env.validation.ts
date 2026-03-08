import { plainToInstance } from 'class-transformer';
import { IsEnum, IsNumber, IsString, validateSync, Min, IsOptional } from 'class-validator';

/**
 * Supported environment types
 */
type Environment = 'development' | 'production' | 'test';

/**
 * Environment variables schema for validation
 * Validates all required environment variables on application startup
 */
class EnvironmentVariables {
    @IsEnum(['development', 'production', 'test'], {
        message: 'NODE_ENV must be one of: development, production, test',
    })
    NODE_ENV: Environment = 'development';

    @IsNumber()
    @Min(1)
    @IsOptional()
    PORT: number = 3000;

    @IsString({
        message: 'MONGODB_URI must be a valid MongoDB connection string',
    })
    MONGODB_URI!: string;

    @IsString({
        message: 'JWT_SECRET is required',
    })
    JWT_SECRET!: string;

    @IsString()
    @IsOptional()
    JWT_EXPIRE?: string;

    @IsString()
    @IsOptional()
    SMTP_HOST?: string;

    @IsNumber()
    @IsOptional()
    SMTP_PORT?: number;

    @IsString()
    @IsOptional()
    SMTP_USER?: string;

    @IsString()
    @IsOptional()
    SMTP_PASSWORD?: string;

    @IsString()
    @IsOptional()
    FROM_EMAIL?: string;

    @IsString()
    @IsOptional()
    FROM_NAME?: string;

    @IsString()
    @IsOptional()
    FRONTEND_URL?: string;

    @IsString()
    @IsOptional()
    RATE_LIMIT_WINDOW_MS?: string;

    @IsString()
    @IsOptional()
    RATE_LIMIT_MAX_REQUESTS?: string;

    // Admin Seeding
    @IsString()
    @IsOptional()
    ADMIN_EMAIL?: string;

    @IsString()
    @IsOptional()
    ADMIN_PASSWORD?: string;

    @IsString()
    @IsOptional()
    ADMIN_NAME?: string;

    @IsString()
    @IsOptional()
    ADMIN_EMPLOYEE_ID?: string;

    // Microsoft Entra ID
    @IsString()
    @IsOptional()
    MICROSOFT_ENTRA_CLIENT_ID?: string;

    @IsString()
    @IsOptional()
    MICROSOFT_ENTRA_SECRET?: string;

    @IsString()
    @IsOptional()
    MICROSOFT_ENTRA_TENANT_ID?: string;

    @IsString()
    @IsOptional()
    MICROSOFT_ENTRA_REDIRECT_URL?: string;

    @IsString()
    @IsOptional()
    CI_NOTIFICATIONS_ENCRYPTION_KEY?: string;
}

/**
 * Validates environment variables against the schema
 * Throws on validation failure to prevent app startup with invalid config
 * 
 * @param config - Record of environment variables
 * @returns Validated environment variables
 */
export function validateEnv(config: Record<string, unknown>): EnvironmentVariables {
    const validatedConfig = plainToInstance(EnvironmentVariables, config, {
        enableImplicitConversion: true,
    });

    const errors = validateSync(validatedConfig, {
        skipMissingProperties: false,
    });

    if (errors.length > 0) {
        const errorMessages = errors
            .map((error) => {
                const constraints = error.constraints ?? {};
                return Object.values(constraints).join(', ');
            })
            .join('\n');

        throw new Error(`Environment validation failed:\n${errorMessages}`);
    }

    return validatedConfig;
}
