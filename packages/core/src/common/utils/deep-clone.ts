import { isClassInstance, isObjectLiteral } from './type-validators.js';

export function deepClone<Input extends string | number | any[] | object>(input: Input): Input {
    if (Array.isArray(input)) {
        const output = [] as any;
        for (let i = 0; i < input.length; i++) {
            output[i] = deepClone(input[i]);
        }
        return output;
    }

    if (isObjectLiteral(input) && !isClassInstance(input)) {
        const output: any = {};
        for (const key in input) {
            // eslint-disable-next-line no-prototype-builtins
            if (input.hasOwnProperty(key)) {
                output[key] = deepClone((input as any)[key]);
            }
        }
        return output;
    }

    // if a class instance, or primitive value -> return input as-is
    return input;
}
