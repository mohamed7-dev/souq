import {
    DEFAULT_ADMIN_API_PATH,
    DEFAULT_API_HOST,
    DEFAULT_API_PORT,
    DEFAULT_STOREFRONT_API_PATH,
} from '@repo/common/constants';
import { RuntimeAppConfig } from './app-config.js';
import { StdoutLoggerStrategy } from './system-options/logger/stdout-logger.strategy.js';

export const defaultAppConfig: RuntimeAppConfig = {
    apiOptions: {
        host: DEFAULT_API_HOST,
        port: DEFAULT_API_PORT,
        admin: {
            path: DEFAULT_ADMIN_API_PATH,
            enableDebugging: true,
            enablePlayground: true,
        },
        storefront: {
            path: DEFAULT_STOREFRONT_API_PATH,
            enableDebugging: true,
            enablePlayground: true,
        },
    },
    systemOptions: {
        loggerStrategy: new StdoutLoggerStrategy(),
    },
    persistenceOptions: {
        connectionOptions: {
            synchronize: false,
            type: 'postgres',
        },
    },
};
