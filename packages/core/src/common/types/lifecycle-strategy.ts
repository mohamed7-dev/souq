import { ModuleRefWrapper } from '../helpers/module-ref-wrapper.js';

export interface LifecycleStrategy {
    onInit?(moduleRefWrapper: ModuleRefWrapper): void | Promise<void>;
    onDestroy?(): void | Promise<void>;
}
