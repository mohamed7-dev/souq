import { PartialAppConfig, RuntimeAppConfig } from './app-config.js';
import { mergeAppConfig } from './merge-config.js';

let resolvedAppConfig: RuntimeAppConfig | undefined = undefined;

export async function setAppConfig(userConfig?: PartialAppConfig): Promise<void> {
    if (!resolvedAppConfig) {
        resolvedAppConfig = await resolveDefaultAppConfig();
    }
    if (userConfig) {
        resolvedAppConfig = mergeAppConfig(resolvedAppConfig, userConfig);
    }
}

export async function getAppConfig(): Promise<RuntimeAppConfig> {
    if (resolvedAppConfig) {
        return resolvedAppConfig;
    } else {
        resolvedAppConfig = await resolveDefaultAppConfig();
        return resolvedAppConfig;
    }
}

export function getAppConfigSync(): RuntimeAppConfig | undefined {
    return resolvedAppConfig;
}

export async function cacheAppConfig(): Promise<void> {
    if (!resolvedAppConfig) return;
    await import('./default-app-config.js').then(mod => mod.defaultAppConfig);
}

async function resolveDefaultAppConfig(): Promise<RuntimeAppConfig> {
    return await import('./default-app-config.js').then(mod => mod.defaultAppConfig);
}
