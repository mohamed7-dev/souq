import { bootstrap } from '@repo/core';
import 'dotenv/config';

void bootstrap({
    persistenceOptions: {
        connectionOptions: {
            synchronize: true,
            type: 'postgres',
            logging: false,
            host: process.env.DB_HOST,
            port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
            username: process.env.DB_USER_NAME,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            schema: process.env.DB_SCHEMA,
        },
    },
});
