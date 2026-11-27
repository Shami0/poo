# Poo

A great way to poop in public.

Poo is a small social API for sharing short public posts. It is built with
Express, TypeScript, PostgreSQL, and Drizzle ORM.

Posts are limited to 140 characters. A small list of profane words is replaced
with `****` before a post is saved.

## Requirements

- Node.js 20.6 or newer
- PostgreSQL

## Getting started

1. Install dependencies:

	```sh
	npm install
	```

2. Create a PostgreSQL database and add a `.env` file in the project root:

	```env
	PORT=8080
	PLATFORM=local
	POLKA_KEY=development-key
	DB_URL=postgres://postgres:postgres@localhost:5432/poo
	JWT_SECRET=replace-this-in-development
	```

3. Apply the database migrations:

	```sh
	npm run migrate
	```

4. Start the development server:

	```sh
	npm run dev
	```

The API is available at `http://localhost:8080` by default.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Build and start the server |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Start the compiled server |
| `npm test` | Run the test suite |
| `npm run generate` | Generate a Drizzle migration |
| `npm run migrate` | Apply pending Drizzle migrations |

## API

Protected endpoints use an access token in the `Authorization` header:

```text
Authorization: Bearer <access-token>
```

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/api/healthz` | No | Readiness check |
| `POST` | `/api/users` | No | Create a user |
| `PUT` | `/api/users` | Yes | Update the current user |
| `POST` | `/api/login` | No | Log in and receive access and refresh tokens |
| `POST` | `/api/refresh` | Refresh token | Create a new access token |
| `POST` | `/api/revoke` | Refresh token | Revoke a refresh token |
| `POST` | `/api/poops` | Yes | Create a post |
| `GET` | `/api/poops` | No | List posts |
| `GET` | `/api/poops/:poopId` | No | Get one post |
| `DELETE` | `/api/poops/:poopId` | Yes | Delete your own post |
| `GET` | `/admin/metrics` | No | View request metrics |
| `POST` | `/admin/reset` | No | Reset application data in development |
| `POST` | `/api/polka/webhooks` | No | Handle the Polka upgrade webhook |

### Create a user

```sh
curl -X POST http://localhost:8080/api/users \
  -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com","password":"a-secure-password"}'
```

### Log in

```sh
curl -X POST http://localhost:8080/api/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com","password":"a-secure-password"}'
```

The response includes `token` and `refreshToken` values.

### Create a poop

```sh
curl -X POST http://localhost:8080/api/poops \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <access-token>' \
  -d '{"body":"Hello from Poo"}'
```

The list endpoint accepts `authorId` and `sort=desc` query parameters:

```text
GET /api/poops?authorId=<user-id>&sort=desc
```

## Project structure 

- `src/index.ts` - Express application and route registration
- `src/api/` - HTTP handlers and middleware
- `src/db/` - Drizzle schema, queries, and migrations
- `src/test/` - Vitest tests