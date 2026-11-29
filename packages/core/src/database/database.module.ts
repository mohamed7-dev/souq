import { DynamicModule, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '../config/config.module.js';
import { ConfigService } from '../config/config.service.js';
import { TypeormLogger } from '../logger/typeorm-logger.js';
import { DatabaseService } from './database.service.js';

let typeormModule: DynamicModule | undefined = undefined;

@Module({
    providers: [DatabaseService],
    exports: [DatabaseService],
})
export class DatabaseModule {
    public static forRoot(): DynamicModule {
        if (!typeormModule) {
            typeormModule = TypeOrmModule.forRootAsync({
                imports: [ConfigModule],
                inject: [ConfigService],
                useFactory: (configService: ConfigService) => {
                    const dbConnectionOptions = configService.dbConnectionOptions;
                    return {
                        ...dbConnectionOptions,
                        logger: dbConnectionOptions.logger ?? new TypeormLogger(dbConnectionOptions.logging),
                    };
                },
            });
        }
        return {
            module: DatabaseModule,
            imports: [typeormModule],
        };
    }
}
