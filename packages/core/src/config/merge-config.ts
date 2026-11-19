import { deepClone } from '../common/utils/deep-clone.js';
import { assignPropToObject, objectPrototypeKeys } from '../common/utils/object-assign.js';
import { isClassInstance, isObjectLiteral } from '../common/utils/type-validators.js';
import { PartialAppConfig, RuntimeAppConfig } from './app-config.js';

export function mergeAppConfig<Dest extends RuntimeAppConfig>(
    dest: Dest,
    src: PartialAppConfig,
    depth = 0,
): Dest {
    if (!src) return dest;

    // we should implement simple deep clone that only supports
    // cloning array, and primitives
    // and only run it when depth === 0
    // this ensures dest is not mutated, but cloned
    if (depth === 0) {
        dest = deepClone(dest);
    }

    if (isObjectLiteral(src) && isObjectLiteral(dest)) {
        for (const key in src) {
            if (objectPrototypeKeys.includes(key)) {
                continue;
            }

            const typedKey = key as keyof typeof src;
            const srcValue = src[typedKey];
            if (!dest[typedKey]) {
                assignPropToObject(dest, key, {});
            }

            if (!isObjectLiteral(srcValue)) {
                assignPropToObject(dest, key, srcValue);
            } else {
                if (isClassInstance(srcValue)) {
                    // class instance
                    assignPropToObject(dest, key, srcValue);
                } else {
                    // object literal
                    mergeAppConfig(dest[typedKey] as any, src[typedKey] as PartialAppConfig, depth + 1);
                }
            }
        }
    }
    return dest;
}
