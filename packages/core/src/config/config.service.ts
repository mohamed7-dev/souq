import { Injectable } from '@nestjs/common';
import { getAppConfig, getAppConfigSync } from './app-config-api.js';
import { RuntimeAppConfig } from './app-config.js';

@Injectable()
export class ConfigService {
    private resolvedAppConfig: RuntimeAppConfig;

    constructor() {
        const appConfig = getAppConfigSync();
        if (appConfig) {
            this.resolvedAppConfig = appConfig;
        } else {
            void getAppConfig().then(config => {
                this.resolvedAppConfig = config;
            });
        }
    }

    get apiOptions(): RuntimeAppConfig['apiOptions'] {
        return this.resolvedAppConfig.apiOptions;
    }

    get systemOptions(): RuntimeAppConfig['systemOptions'] {
        return this.resolvedAppConfig.systemOptions;
    }

    get persistenceOptions(): RuntimeAppConfig['persistenceOptions'] {
        return this.resolvedAppConfig.persistenceOptions;
    }

    get dbConnectionOptions(): RuntimeAppConfig['persistenceOptions']['connectionOptions'] {
        return this.resolvedAppConfig.persistenceOptions.connectionOptions;
    }
}
