import { NestApplicationOptions } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { getAppConfig, setAppConfig } from './config/app-config-api.js';
import { PartialAppConfig, RuntimeAppConfig } from './config/app-config.js';
import { Logger } from './logger/logger.js';

export async function bootstrap(
    appConfigOptions?: PartialAppConfig,
    nestAppConfigOptions?: NestApplicationOptions,
): Promise<NestExpressApplication> {
    const finalConfig = await runPreConfig(appConfigOptions);

    Logger.setLoggerStrategy(finalConfig.systemOptions.loggerStrategy);
    Logger.info(`Bootstrapping Server (pid: ${process.pid})...`);

    const { host, port } = finalConfig.apiOptions;
    const app = await NestFactory.create<NestExpressApplication>(
        await import('./app.module.js').then(mod => mod.AppModule),
        {
            logger: new Logger(),
            ...nestAppConfigOptions,
        },
    );

    await app.listen(port, host, () => {
        Logger.info(`Server bootstrapped successfully and started listening on ${host}:${port}`);
    });

    return app;
}

async function runPreConfig(appConfigOptions?: PartialAppConfig): Promise<RuntimeAppConfig> {
    if (appConfigOptions) {
        await setAppConfig(appConfigOptions);
    }

    const appConfig = await getAppConfig();

    return appConfig;
}
