import { Module } from '@nestjs/common';
import { configureAdminGqlApi, configureStorefrontGqlApi } from './config/configure-gql.js';

@Module({})
export class AdminApiModule {}

@Module({})
export class StorefrontApiModule {}

@Module({
    imports: [AdminApiModule, StorefrontApiModule, configureAdminGqlApi(), configureStorefrontGqlApi()],
})
export class ApiModule {}
