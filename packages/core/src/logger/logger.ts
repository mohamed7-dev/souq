import { LoggerService } from '@nestjs/common';
import { DummyLogger } from '../config/system-options/logger/dummy-logger.strategy.js';
import { LoggerStrategy } from '../config/system-options/logger/logger-strategy.js';

export class Logger implements LoggerService {
    private static _strategy: LoggerStrategy = new DummyLogger();
    private static _instance: typeof Logger = Logger;

    public static setLoggerStrategy(loggerStrategy: LoggerStrategy): void {
        Logger._strategy = loggerStrategy;
    }

    private get instance(): typeof Logger {
        const { _instance } = Logger;
        return _instance;
    }

    static get loggerStrategy(): LoggerStrategy {
        return Logger._strategy;
    }

    /**@internal */
    log(message: any, context?: string, meta?: Record<string, unknown>): void {
        this.instance.info(message, context, meta);
    }

    /**@internal */
    error(message: any, context?: string, meta?: Record<string, unknown>): void {
        this.instance.error(message, context, meta);
        if (message instanceof Error) {
            const err = message;
            this.instance.error(err.message, context, { stack: err.stack });
        } else {
            this.instance.error(message, context, meta);
        }
    }

    /**@internal */
    warn(message: any, context?: string, meta?: Record<string, unknown>): void {
        this.instance.warn(message, context, meta);
    }

    /**@internal */
    debug?(message: any, context?: string, meta?: Record<string, unknown>): void {
        this.instance.debug(message, context, meta);
    }

    /**@internal */
    verbose?(message: any, context?: string, meta?: Record<string, unknown>): void {
        this.instance.debug(message, context, meta);
    }

    static debug(message: string, context?: string, meta?: Record<string, unknown>): void {
        Logger.loggerStrategy.debug(message, context, meta);
    }
    static info(message: string, context?: string, meta?: Record<string, unknown>): void {
        Logger.loggerStrategy.info(message, context, meta);
    }
    static warn(message: string, context?: string, meta?: Record<string, unknown>): void {
        Logger.loggerStrategy.warn(message, context, meta);
    }
    static error(message: string, context?: string, meta?: Record<string, unknown>): void {
        Logger.loggerStrategy.error(message, context, meta);
    }
}
