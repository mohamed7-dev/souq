import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { DynamicModule } from '@nestjs/common';
import { GraphQLModule, GraphQLTypesLoader } from '@nestjs/graphql';
import { buildSchema, printSchema } from 'graphql';
import { ConfigModule } from '../../config/config.module.js';
import { ConfigService } from '../../config/config.service.js';
import { AdminApiModule, StorefrontApiModule } from '../api.module.js';
import { AdminApiTypePaths, StorefrontApiTypePaths } from '../common/type-paths.js';

interface ApiOptions {
    apiType: 'admin' | 'storefront';
    apiPath: string;
    apiTypePaths: string[];
    enablePlayground: boolean;
    enableDebugging: boolean;
    resolverModules: Array<any>;
}

async function buildGqlModuleConfigOptions(
    apiOptions: ApiOptions,
    graphQLTypesLoader: GraphQLTypesLoader,
): Promise<ApolloDriverConfig> {
    // obtain schema from type paths
    const typeDefs = await graphQLTypesLoader.mergeTypesByPaths(apiOptions.apiTypePaths);
    const schema = buildSchema(typeDefs);

    return {
        path: apiOptions.apiPath,
        typeDefs: printSchema(schema),
        playground: apiOptions.enablePlayground,
        debug: apiOptions.enableDebugging,
        resolvers: apiOptions.resolverModules,
        include: [...apiOptions.resolverModules],
    };
}

function configureGqlApi(getApiOptions: (configService: ConfigService) => ApiOptions): DynamicModule {
    return GraphQLModule.forRootAsync({
        driver: ApolloDriver,
        useFactory: async (configService: ConfigService, graphQLTypesLoader: GraphQLTypesLoader) => {
            return await buildGqlModuleConfigOptions(getApiOptions(configService), graphQLTypesLoader);
        },
        inject: [ConfigService, GraphQLTypesLoader],
        imports: [ConfigModule],
    });
}

export function configureAdminGqlApi(): DynamicModule {
    return configureGqlApi(configService => ({
        apiType: 'admin',
        apiPath: configService.apiOptions.admin.path,
        apiTypePaths: AdminApiTypePaths,
        enableDebugging: configService.apiOptions.admin.enableDebugging,
        enablePlayground: configService.apiOptions.admin.enablePlayground,
        resolverModules: [AdminApiModule],
    }));
}
export function configureStorefrontGqlApi(): DynamicModule {
    return configureGqlApi(configService => ({
        apiType: 'admin',
        apiPath: configService.apiOptions.storefront.path,
        apiTypePaths: StorefrontApiTypePaths,
        enableDebugging: configService.apiOptions.storefront.enableDebugging,
        enablePlayground: configService.apiOptions.storefront.enablePlayground,
        resolverModules: [StorefrontApiModule],
    }));
}
