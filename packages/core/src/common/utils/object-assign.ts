import { isObjectLiteral } from './type-validators.js';

export const objectPrototypeKeys = ['prototype', '__proto__', 'constructor'];

export function assignPropToObject(object: unknown, key: string, value: any): void {
    if (!isObjectLiteral(object) || objectPrototypeKeys.includes(key)) return;

    Object.defineProperty(object, key, {
        value,
        enumerable: true,
        writable: true,
        configurable: true,
    });
}
