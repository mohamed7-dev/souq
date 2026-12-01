# Souq Implementation PLAN

Status: `[ ]` not started, `[-]` in progress, `[x]` complete, `[!]` blocked.

No task is complete until its acceptance criteria pass.

## Phase 1 __ Monorepo Setup

- [x] Setup pnpm monorepo.
- [x] Configure vscode settings to enforce local prettier, and typescript versions.
- [x] Configure husky, commitlint, and lint-staged.
- [x] Setup eslint. the package should be exporting technology specific `.js` modules.
- [x] Setup prettier on the repository level.
- [x] Setup typescript. the package should be exporting environment specific `.json` files.
- [x] Setup shared vitest on the repository level.
- [x] Setup common package that exports es modules only.
- [x] Setup core package that depends on `eslint-config`, `typescript-config`, and `common` packages.
- [x] Core package should be exporting `bootstrap` entrypoint function that receives optional app-provided config, and nestjs app config.
- [x] Setup dev-server package that depends on `core` package.

### Acceptance Criteria

- [x] `pnpm install --frozen-lockfile` passes.
- [x] pnpm resolves every package.
- [x] eslint, typescript, and vitest are wired properly into the `core`, `common`, and `dev-server` packages.
- [x] `dev-server` bootstraps nestjs server with no errors.

## Phase 2 __ Getting Logger Ready

- [x] add `systemOptions.logger` option to the config object.
- [x] define logger strategy and export it from the package.
- [x] implement default `StdoutLoggerStrategy`.
- [x] replace the default nestjs logger with a logger that implement nestjs `LoggerService` and uses the resolved logger strategy as the engine.
- [x] define `LifecycleStrategy` interface that can be extended by any strategy that needs to perform setup and teardown.
- [x] logger strategy should be granted access to the module ref of nestjs so that they can contribute to the application lifecycle hooks.
- [x] add config service getter for `systemOptions` .

### Acceptance Criteria

- [x] nestjs uses the custom logger internally.
- [x] the log level of the `StdoutLoggerStrategy` can be configured in different environments.

## Phase 3 __ Getting Database Ready

- [x] add `persistenceOptions` option to the config object with a getter in the `ConfigService`.
- [x] default database connection options uses `postgresql`, with `pg` driver.
- [x] the runtime connection options are externalized to the hosting env.
- [x] create `DatabaseModule` that reads the configured connection options, and instantiate
      `typeorm` dynamic module.
- [x] create `DatabaseService` that offers a getter for the `#typeorm.DataSource`.
- [x] import `DatabaseModule` from the `AppModule`.
- [x] `dev-server` configures the connection options to connect to a dev database.
- [x] create `TypeormLogger` that uses the `Logger` to implement `#typeorm.Logger` interface.

### Acceptance Criteria

- [x] `dev-server` bootstraps nestjs server successfully.
- [x] `typeorm` connects to the containerized database successfully.

## Phase 4 __ Getting API Ready

- [x] modify `apiOptions` option of the config object to separate admin, and storefront apis.
- [x] create `StorefrontApiModule` that encapsulates the storefront api resolvers and controllers.
- [x] create `AdminApiModule` that encapsulates the admin api resolvers and controllers.
- [x] create `ApiModule` that imports `AdminApiModule`, and `StorefrontApiModule`.
- [x] import `ApiModule` from the `AppModule`.
- [x] `ApiModule` instantiates two instances of the graphql modules asynchronously.
- [x] move default port and host to the common package constants.

### Acceptance Criteria

- [x] `dev-server` bootstraps nestjs server successfully.
- [x] the two graphql APIs are accessible on the configured paths.
- [x] default apollo playground is accessible on the configured paths.
