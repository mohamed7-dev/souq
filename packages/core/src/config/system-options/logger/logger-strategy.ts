import { LifecycleStrategy } from '../../../common/types/lifecycle-strategy.js';

export interface LoggerStrategy extends LifecycleStrategy {
    debug(message: string, context?: string, meta?: Record<string, unknown>): void;
    info(message: string, context?: string, meta?: Record<string, unknown>): void;
    warn(message: string, context?: string, meta?: Record<string, unknown>): void;
    error(message: string, context?: string, meta?: Record<string, unknown>): void;
}

export enum LogLevel {
    DEBUG = 3,
    INFO = 2,
    WARN = 1,
    ERROR = 0,
}
