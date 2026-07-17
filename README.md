# Tupside

Enterprise-grade music distribution, publishing, licensing, marketing, playlisting, analytics, and artist management platform.

## Vision

Tupside empowers artists, labels, and music industry professionals with a unified platform to distribute music globally, manage publishing rights, license content, run marketing campaigns, pitch to playlists, and track performance analytics — all from one place.

## Architecture Overview

Tupside is a **Turborepo monorepo** managed with **pnpm workspaces**. Applications are independently deployable; shared logic lives in internal packages.

## Engineering Principles

- Clean Architecture
- SOLID
- API First
- Security by Design
- Domain Driven Design
- Modular Monolith (initially)

## Roadmap

Sprint 1
- Infrastructure

Sprint 2
- Authentication

Sprint 3
- Artists

Sprint 4
- Catalog

Sprint 5
- Distribution

Sprint 6
- Publishing

Sprint 7
- Marketing

Sprint 8
- Licensing

Sprint 9
- Analytics

Sprint 10
- AI

```
tupside/
├── apps/
│   ├── web/          Next.js — public-facing web application
│   └── api/          NestJS — backend API service
├── packages/
│   ├── ui/           Shared React component library (Tailwind)
│   ├── types/        Shared TypeScript types
│   ├── shared/       Shared utilities
│   ├── database/     Database layer (placeholder)
│   ├── tsconfig/     Shared TypeScript configurations
│   └── eslint-config/ Shared ESLint configurations
├── docker/           Dockerfiles for web and api
├── docs/             Project documentation
└── .github/          CI workflows and templates
```

### Tech Stack

| Layer            | Technology                                      |
| ---------------- | ----------------------------------------------- |
| Monorepo         | Turborepo + pnpm workspaces                     |
| Frontend         | Next.js 15 (App Router), React 19, Tailwind CSS |
| Backend          | NestJS 11                                       |
| Language         | TypeScript (strict mode)                        |
| Linting          | ESLint 9 (flat config)                          |
| Formatting       | Prettier                                        |
| Containerization | Docker Compose                                  |

## Prerequisites

- **Node.js** >= 20
- **pnpm** >= 9 (project uses 11.13.1 via Corepack)
- **Docker** (optional, for containerized development)

## Getting Started

### 1. Clone and install

```bash
git clone <repository-url>
cd tupside
corepack enable
pnpm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

| Variable              | Default                 | Description             |
| --------------------- | ----------------------- | ----------------------- |
| `WEB_PORT`            | `3000`                  | Web app port            |
| `API_PORT`            | `4000`                  | API server port         |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | API URL for the web app |

### 3. Development

```bash
# Start all apps in dev mode
pnpm dev

# Start individual apps
pnpm --filter @tupside/web dev
pnpm --filter @tupside/api dev
```

| App | URL                   |
| --- | --------------------- |
| Web | http://localhost:3000 |
| API | http://localhost:4000 |

### 4. Build

```bash
pnpm build
```

### 5. Lint and format

```bash
pnpm lint
pnpm typecheck
pnpm format        # auto-fix formatting
pnpm format:check  # check only
```

### 6. Docker

```bash
docker compose up --build
```

## Folder Structure

```
.
├── apps/
│   ├── web/                    Next.js web application
│   └── api/                    NestJS API service
├── packages/
│   ├── ui/                     Shared UI components
│   ├── types/                  Shared TypeScript types
│   ├── shared/                 Shared utilities
│   ├── database/               Database layer (placeholder)
│   ├── tsconfig/               TypeScript config presets
│   └── eslint-config/          ESLint config presets
├── docker/
│   ├── Dockerfile.web
│   └── Dockerfile.api
├── docs/
│   ├── architecture/           System design docs
│   ├── adr/                    Architecture Decision Records
│   ├── api/                    API documentation
│   ├── database/               Database documentation
│   ├── product/                Product requirements
│   └── sprints/                Sprint notes
├── .github/
│   ├── workflows/ci.yml        CI pipeline
│   ├── ISSUE_TEMPLATE/         Issue templates
│   └── PULL_REQUEST_TEMPLATE.md
├── docker-compose.yml
├── turbo.json
├── pnpm-workspace.yaml
└── .env.example
```

## Package Naming

All internal packages use the `@tupside/*` scope:

| Package                  | Description           |
| ------------------------ | --------------------- |
| `@tupside/web`           | Web application       |
| `@tupside/api`           | API service           |
| `@tupside/ui`            | UI component library  |
| `@tupside/types`         | Shared types          |
| `@tupside/shared`        | Shared utilities      |
| `@tupside/database`      | Database layer        |
| `@tupside/tsconfig`      | TS config presets     |
| `@tupside/eslint-config` | ESLint config presets |

## Documentation

See the [docs/](./docs/) directory for architecture, ADRs, API specs, and product documentation.

## License

Proprietary. All rights reserved.
