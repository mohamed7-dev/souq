export function isObjectLiteral(input: any): input is object {
    return input && typeof input === 'object' && !Array.isArray(input);
}

export function isClassInstance(input: any): boolean {
    if (!isObjectLiteral(input)) return false;
    return input.constructor && input.constructor.name !== 'Object';
}
