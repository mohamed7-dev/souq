/* eslint-disable @typescript-eslint/no-unused-vars */
import { LoggerStrategy } from './logger-strategy.js';

export class DummyLogger implements LoggerStrategy {
    debug(message: string, context?: string, meta?: Record<string, unknown>): void {
        // noop!
    }

    error(message: string, context?: string, meta?: Record<string, unknown>): void {
        // noop!
    }

    info(message: string, context?: string): void {
        // noop!
    }

    warn(message: string, context?: string, meta?: Record<string, unknown>): void {
        // noop!
    }
}
