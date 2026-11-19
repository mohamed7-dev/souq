import { Injectable } from '@nestjs/common';
import { getAppConfig } from './app-config-api.js';
import { RuntimeAppConfig } from './app-config.js';

@Injectable()
export class ConfigService {
    private resolvedAppConfig: RuntimeAppConfig;
    constructor() {
        void getAppConfig().then(config => {
            this.resolvedAppConfig = config;
        });
    }

    get apiConfigOptions(): RuntimeAppConfig['apiOptions'] {
        return this.resolvedAppConfig.apiOptions;
    }
}
