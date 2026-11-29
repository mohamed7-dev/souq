import { LoggerOptions, ObjectLiteral, QueryRunner, Logger as TypeOrmLoggerInterface } from 'typeorm';
import { Logger } from './logger.js';

const LOGGER_CONTEXT = 'Typeorm';
const DEFAULT_OPTIONS: LoggerOptions = ['error', 'warn', 'schema', 'migration'];
type TypeOrmLogLevel = Exclude<LoggerOptions, 'all' | boolean>[number];

export class TypeormLogger implements TypeOrmLoggerInterface {
    constructor(private readonly options: LoggerOptions = DEFAULT_OPTIONS) {}

    log(level: 'log' | 'info' | 'warn', message: any, queryRunner?: QueryRunner): void {
        if (!this.shouldLog(level)) return;
        const handler = this.getLogHandler(level);
        handler(message, queryRunner);
    }

    logQuery(query: string, parameters?: any[] | ObjectLiteral, queryRunner?: QueryRunner): void {
        if (!this.shouldLog('query')) return;

        Logger.debug('Query', LOGGER_CONTEXT, { query, parameters, queryRunner });
    }

    logMigration(message: string, queryRunner?: QueryRunner): void {
        if (!this.shouldLog('migration')) return;
        Logger.info(message, LOGGER_CONTEXT, { queryRunner });
    }

    logSchemaBuild(message: string, queryRunner?: QueryRunner): void {
        if (!this.shouldLog('schema')) return;
        Logger.info(message, LOGGER_CONTEXT, { queryRunner });
    }

    logQuerySlow(
        time: number,
        query: string,
        parameters?: any[] | ObjectLiteral,
        queryRunner?: QueryRunner,
    ): void {
        Logger.warn(`Query is slow`, LOGGER_CONTEXT, { executionTime: time, query, parameters, queryRunner });
    }

    logQueryError(
        error: string | Error,
        query: string,
        parameters?: any[] | ObjectLiteral,
        queryRunner?: QueryRunner,
    ): void {
        if (!this.shouldLog('error')) return;
        Logger.error('Query error', LOGGER_CONTEXT, { error, query, parameters, queryRunner });
    }

    private getLogHandler(level: 'log' | 'info' | 'warn') {
        switch (level) {
            case 'warn':
                return (msg: any, queryRunner?: QueryRunner): void =>
                    Logger.warn(msg, LOGGER_CONTEXT, { queryRunner });
            default:
                return (msg: any, queryRunner?: QueryRunner): void =>
                    Logger.info(msg, LOGGER_CONTEXT, { queryRunner });
        }
    }

    private shouldLog(level: TypeOrmLogLevel | 'log' | 'info' | 'warn'): boolean {
        if (this.options === 'all' || this.options === true) return true;
        return this.options && Array.isArray(this.options) && this.options.includes(level);
    }
}
