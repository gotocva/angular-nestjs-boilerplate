import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { configuration } from './configuration';
import { validateEnv } from './env.validation';

/**
 * Global configuration module
 * Loads and validates environment variables on startup
 * 
 * Features:
 * - Environment variable validation
 * - Typed configuration access
 * - Global availability across all modules
 * - Caching for performance
 */
@Module({
    imports: [
        NestConfigModule.forRoot({
            isGlobal: true,
            cache: true,
            load: [configuration],
            validate: validateEnv,
            envFilePath: ['.env'],
            expandVariables: true,
        }),
    ],
})
export class ConfigModule { }
