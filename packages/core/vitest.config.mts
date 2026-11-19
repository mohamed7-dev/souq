import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        typecheck: {
            tsconfig: path.join(import.meta.dirname, 'tsconfig.test.json'),
        },
    },
});
