# B2C And B2B E-commerce App

## Business Requirements

This project is building an e-commerce application. Key features:

- A storefront app which acts as the b2c portal for selling and buying goods.
- A wholesale app which acts as the b2b portal, but this can be deferred in the MVP however we should
  take it into consideration before making any decision.
- An admin dashboard for configuring both b2c and b2b related operations.
- A server app that handles the business logic.

## Architecture

- The system takes inspirations from vendure in terms of system architecture and folder structure except it's not a pluggable system.
- The system will use a modular monolith deployed as containers on AWS.
- The project is a pnpm monorepo workspace.
- Packages are:
    - core: the backend of the project, it maintains both server, and worker processes.
    - common: the shared constants, utils, contracts, and types.
    - eslint-config: it maintains shared eslint configurations.
    - ts-config: it maintains shared typescript configurations.
    - testing: it maintains testing utilities for e2e testing.
    - dev server: it maintains a dev server that can co-ordinate the core package dev env
      and the admin dashboard.
    - design-system: it maintains shared design system tokens, and components.
    - admin-dashboard: the platform administration dashboard that can be served from the server app as static assets
      built by vite.
- Apps are:
    - storefront: the b2c portal.
    - wholesale: the b2b portal(deferred in MVP).
    - server: the runner of the `bootstrap` and `bootstrapWorker` functions exported from the core package
      and it serves the admin dashboard as static assets built by vite.
- The core package is where business logic lives, it's where the api and the worker processes live
  it exports its entry point, the `bootstrap()` and `bootstrapWorker` of nestjs
  both entrypoint functions receive an argument for configuring the underlying nestjs applications as well as
  the app configuration.
- the Core package behavior is configurable via the config object that gets passed to the entrypoint which then
  gets loaded into memory as long as the application lives, it should be merged into default config options
  before the nestjs applications start. this config object controls every aspect about the application, from the api, database to
  different implementation strategies that swap for example the `InMemoryCacheStrategy` to `RedisCacheStrategy`, **you get the idea**.
- everything that can be have different behavior depending on the environment should be extracted into a strategy.

## Limitations

- the golden rule is that you mustn't sacrifice any point in the architecture at any point during the work.
- relying on AWS doesn't mean that it should be hardcoded into the source code, it should be treated as the default strategy for handling different aspects of the app while remaining swappable at any time.

## Technology Stack

- Platform Admin Dashboard: Reactjs + Vite + Tanstack router + Typescript
- Storefront App: Nextjs + Typescript + Reactjs
- wholesale App: Typescript + Reactjs + Vite
- Back-end: Nestjs and Typescript
- API: Graphql and apollo server
- Database: Postgresql
- ORM: Typeorm
- Testing: Vitest
- Cache: InMemory strategy (In dev mode), and redis strategy(In production)
- Jobs: BullMQ
- File Storage: Local strategy (In dev mode), AWS s3(In production)
- Containers: Docker
- Database hosting: Amazon RDS PostgreSQL (In production)
- CI/CD: Github actions
- Compute: AWS ECS Fargate
- Secrets: AWS Secrets Manager
- Infrastructure: Terraform
- Monitoring: CloudWatch + OpenTelemetry

## Coding Standards

1. Always use the latest versions of libraries and best practices as of today.
2. Always keep your approaches simple, Avoid over-engineering.
3. Add `README.md` file and make it concise. IMPORTANT: no emojis ever.
4. When hitting an issue, always identify the root cause before trying a fix. Don't guess. Prove with evidence then fix.

## Working Documentation

All documents for planning and executing this project will be in the /docs directory.
