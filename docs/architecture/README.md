# Architecture

System architecture documentation for Tupside.

## Overview

Tupside is a Turborepo monorepo with the following runtime components:

```
┌─────────────┐     ┌─────────────┐
│  apps/web   │────▶│  apps/api   │
│  (Next.js)  │     │  (NestJS)   │
└─────────────┘     └─────────────┘
       │                   │
       └─────────┬─────────┘
                 ▼
        ┌─────────────────┐
        │ packages/*      │
        │ ui · types ·    │
        │ shared · db     │
        └─────────────────┘
```

## Principles

- **Clean Architecture** — separation of concerns across layers
- **SOLID** — single responsibility, dependency inversion
- **Monorepo** — shared packages, independent deployable apps
- **TypeScript everywhere** — strict mode, no JavaScript

## Related

- [ADR Index](../adr/README.md)
- [API Documentation](../api/README.md)
- [Database Documentation](../database/README.md)
