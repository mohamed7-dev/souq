import pico from 'picocolors';
import { LoggerStrategy, LogLevel } from './logger-strategy.js';

type PicoInput = string | number | null | undefined;

// TODO: replace app name with the one exported from the common package
const DEFAULT_CONTEXT = 'SouqServer';

interface StdoutLoggerStrategyOptions {
    logLevel?: LogLevel;
    defaultContext?: string;
}

export class StdoutLoggerStrategy implements LoggerStrategy {
    private _logLevel: LogLevel;
    private _defaultContext: string;

    constructor(options?: StdoutLoggerStrategyOptions) {
        this._logLevel = options?.logLevel ?? LogLevel.INFO;
        this._defaultContext = options?.defaultContext ?? DEFAULT_CONTEXT;
    }

    debug(message: string, context?: string, meta?: Record<string, unknown>): void {
        if (LogLevel.DEBUG <= this._logLevel) {
            this.log('Debug', message, LogLevel.DEBUG, context, meta);
        }
    }
    info(message: string, context?: string, meta?: Record<string, unknown>): void {
        if (LogLevel.INFO <= this._logLevel) {
            this.log('Info', message, LogLevel.INFO, context, meta);
        }
    }
    warn(message: string, context?: string, meta?: Record<string, unknown>): void {
        if (LogLevel.WARN <= this._logLevel) {
            this.log('Warn', message, LogLevel.WARN, context, meta);
        }
    }
    error(message: string, context?: string, meta?: Record<string, unknown>): void {
        if (LogLevel.ERROR <= this._logLevel) {
            this.log('Error', message, LogLevel.ERROR, context, meta);
        }
    }

    private log(
        prefix: string,
        message: string,
        level: LogLevel,
        context?: string,
        meta?: Record<string, unknown>,
    ): void {
        const line = [
            this.getPicoColor(level)(`[${prefix}]`),
            '--',
            this.getDateTimeString(),
            '--',
            pico.yellowBright(`[${this.getContext(context)}]`),
            '  ',
            this.getPicoColor(level)(this.stringify(message)),
            '\n',
        ];
        if (meta) {
            line.push(this.getPicoColor(level)(this.stringify({ meta })) + '\n');
        }
        process.stdout.write(line.join(' '));
    }

    private getDateTimeString(): string {
        const timestamp = new Date(Date.now()).toLocaleString(undefined, {
            year: '2-digit',
            month: 'numeric',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
        });

        return pico.gray(timestamp);
    }

    private getContext(context?: string): string {
        return context ?? this._defaultContext;
    }

    private stringify(input: unknown): string {
        if (typeof input === 'string') {
            return input;
        } else {
            return JSON.stringify(input, null, 2);
        }
    }

    private getPicoColor(logLevel: LogLevel): (input: PicoInput) => string {
        const map = {
            [LogLevel.DEBUG]: (input: PicoInput): string => pico.magentaBright(input),
            [LogLevel.INFO]: (input: PicoInput): string => pico.magenta(input),
            [LogLevel.WARN]: (input: PicoInput): string => pico.yellow(input),
            [LogLevel.ERROR]: (input: PicoInput): string => pico.red(input),
        };
        return map[logLevel];
    }
}
