export interface ApiConfigOptions {
    host?: string;
    port?: number;
}

export interface AppConfig {
    apiOptions?: ApiConfigOptions;
}

export type RuntimeAppConfig = Required<AppConfig> & {
    apiOptions: Required<ApiConfigOptions>;
};

export type PartialAppConfig = Partial<AppConfig>;
