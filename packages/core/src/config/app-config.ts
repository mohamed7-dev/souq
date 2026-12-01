import { DataSourceOptions } from 'typeorm';
import { LoggerStrategy } from './system-options/logger/logger-strategy.js';

export interface ApiActorConfigOptions {
    path?: string;
    enablePlayground?: boolean;
    enableDebugging?: boolean;
}

export interface ApiConfigOptions {
    host?: string;
    port?: number;
    admin?: ApiActorConfigOptions;
    storefront?: ApiActorConfigOptions;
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
    apiOptions: Required<ApiConfigOptions> & {
        admin: Required<ApiActorConfigOptions>;
        storefront: Required<ApiActorConfigOptions>;
    };
    systemOptions: Required<SystemConfigOptions>;
    persistenceOptions: Required<PersistenceConfigOptions>;
};

export type PartialAppConfig = Partial<AppConfig>;
