# API Documentation

API specifications and integration guides for the Tupside platform.

## Base URL

| Environment | URL                     |
| ----------- | ----------------------- |
| Local       | `http://localhost:4000` |
| Production  | TBD                     |

## Status

The API scaffold is in place (`apps/api`). Endpoints will be documented here as they are implemented.

## Conventions

- All endpoints use DTOs with validation
- Responses follow the `@tupside/types` `ApiResponse<T>` shape
- Authentication will be documented in a future ADR
