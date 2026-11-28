import { Type } from '@nestjs/common';
import { ContextId, ModuleRef } from '@nestjs/core';

type TypeOrToken<Input> = string | symbol | Type<Input>;

export class ModuleRefWrapper {
    constructor(private readonly moduleRef: ModuleRef) {}

    /**
     * @description
     * Wraps the Nestjs `ModuleRef.get()` method.
     */
    public get<Input, Result = Input>(typeOrToken: TypeOrToken<Input>): Result {
        return this.moduleRef.get<Input, Result>(typeOrToken, { strict: false });
    }

    /**
     * @description
     * Wraps the Nestjs `ModuleRef.resolve()` method.
     */
    public resolve<Input, Result = Input>(
        typeOrToken: TypeOrToken<Input>,
        contextId?: ContextId,
    ): Promise<Result> {
        return this.moduleRef.resolve<Input, Result>(typeOrToken, contextId, { strict: false });
    }
}
