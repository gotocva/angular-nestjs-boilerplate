import { Module, Logger, OnModuleDestroy, OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';
import type { AppConfiguration } from '@config';

/**
 * Database module for MongoDB connection using Mongoose
 * 
 * Features:
 * - Async connection using ConfigService (no direct process.env access)
 * - Production-ready connection options
 * - Graceful connection cleanup on application shutdown
 * - Connection state logging
 * - Retry logic for transient failures
 */
@Module({
    imports: [
        MongooseModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService<AppConfiguration, true>) => {
                const uri = configService.get('database.uri', { infer: true });
                const logger = new Logger('DatabaseModule');

                logger.log('Initializing MongoDB connection...');

                return {
                    uri,
                    // Connection options for production stability
                    autoIndex: process.env.NODE_ENV !== 'production',
                    maxPoolSize: 10,
                    minPoolSize: 2,
                    serverSelectionTimeoutMS: 5000,
                    socketTimeoutMS: 45000,
                    // Retry settings for transient failures
                    retryWrites: true,
                    retryReads: true,
                    // Connection lifecycle callbacks
                    connectionFactory: (connection: Connection) => {
                        connection.on('connected', () => {
                            logger.log('MongoDB connection established successfully');
                        });

                        connection.on('disconnected', () => {
                            logger.warn('MongoDB connection disconnected');
                        });

                        connection.on('error', (error: Error) => {
                            logger.error(`MongoDB connection error: ${error.message}`);
                        });

                        connection.on('reconnected', () => {
                            logger.log('MongoDB reconnected successfully');
                        });

                        return connection;
                    },
                };
            },
        }),
    ],
    exports: [MongooseModule],
})
export class DatabaseModule implements OnModuleDestroy, OnApplicationShutdown {
    private readonly logger = new Logger(DatabaseModule.name);

    constructor(
        @InjectConnection() private readonly connection: Connection,
    ) { }

    /**
     * Handles module destruction - closes MongoDB connection
     * Called when the module is being destroyed
     */
    async onModuleDestroy(): Promise<void> {
        await this.closeConnection('Module destroy');
    }

    /**
     * Handles application shutdown signals (SIGINT, SIGTERM)
     * Ensures graceful connection closure on application restart/stop
     * 
     * @param signal - The shutdown signal received
     */
    async onApplicationShutdown(signal?: string): Promise<void> {
        await this.closeConnection(`Application shutdown (signal: ${signal ?? 'none'})`);
    }

    /**
     * Safely closes the MongoDB connection
     * Prevents errors when connection is already closed
     * 
     * @param reason - Reason for closing the connection (for logging)
     */
    private async closeConnection(reason: string): Promise<void> {
        if (this.connection.readyState === 1) {
            this.logger.log(`Closing MongoDB connection. Reason: ${reason}`);
            try {
                await this.connection.close();
                this.logger.log('MongoDB connection closed successfully');
            } catch (error) {
                const message = error instanceof Error ? error.message : 'Unknown error';
                this.logger.error(`Error closing MongoDB connection: ${message}`);
            }
        } else {
            this.logger.log(`MongoDB connection already closed (state: ${this.connection.readyState})`);
        }
    }
}
