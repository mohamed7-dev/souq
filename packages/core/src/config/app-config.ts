import { DataSourceOptions } from 'typeorm';
import { LoggerStrategy } from './system-options/logger/logger-strategy.js';

export interface ApiConfigOptions {
    host?: string;
    port?: number;
}

export interface PersistenceConfigOptions {
    connectionOptions?: DataSourceOptions;
}

export interface SystemConfigOptions {
    loggerStrategy?: LoggerStrategy;
}

export interface AppConfig {
    apiOptions?: ApiConfigOptions;
    systemOptions?: SystemConfigOptions;
    persistenceOptions?: PersistenceConfigOptions;
}

export type RuntimeAppConfig = Required<AppConfig> & {
    apiOptions: Required<ApiConfigOptions>;
    systemOptions: Required<SystemConfigOptions>;
    persistenceOptions: Required<PersistenceConfigOptions>;
};

export type PartialAppConfig = Partial<AppConfig>;
