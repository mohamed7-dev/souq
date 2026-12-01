import { join } from 'path';

const srcRootDir = join(import.meta.dirname, '..', '..');

export const AdminApiTypePaths = [join(srcRootDir, 'api', 'schemas', 'admin', '*.graphql')];
export const StorefrontApiTypePaths = [join(srcRootDir, 'api', 'schemas', 'storefront', '*.graphql')];
