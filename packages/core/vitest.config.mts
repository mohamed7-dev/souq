import { commonVitestConfig } from '@repo/testing/vitest';
import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        ...commonVitestConfig,
        typecheck: {
            tsconfig: path.join(import.meta.dirname, 'tsconfig.test.json'),
        },
    },
});
