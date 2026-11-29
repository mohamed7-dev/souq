import { RuntimeAppConfig } from './app-config.js';
import { StdoutLoggerStrategy } from './system-options/logger/stdout-logger.strategy.js';

export const defaultAppConfig: RuntimeAppConfig = {
    apiOptions: {
        host: 'localhost',
        port: 3010,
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
