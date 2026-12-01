import { Module } from '@nestjs/common';
import { ApiModule } from './api/api.module.js';
import { ConfigModule } from './config/config.module.js';
import { DatabaseModule } from './database/database.module.js';

@Module({
    imports: [ConfigModule, DatabaseModule.forRoot(), ApiModule],
})
export class AppModule {}
