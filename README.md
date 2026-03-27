# Fullstack Tasks App

A task management app with an Express backend and PostgreSQL database.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose

## Run with Docker

```bash
docker compose up --build
```

This starts:
- **API** at `http://localhost:1234`
- **PostgreSQL** at `localhost:5432`

## Run locally (without Docker)

### Requirements

- Node.js 20+
- PostgreSQL running locally

### Setup

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create a `.env` file in `backend/`:

```
PORT=1234
DATABASE_URL=postgres://postgres:postgres@localhost:5432/tasks_db
```

3. Create the database and tasks table:

```sql
CREATE DATABASE tasks_db;
\c tasks_db
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL
);
```

4. Start the server:

```bash
npm run start
```

## API Endpoints

| Method | Endpoint     | Description       |
|--------|-------------|-------------------|
| GET    | /tasks      | Get all tasks     |
| POST   | /tasks      | Create a task     |
| PUT    | /tasks/:id  | Update a task     |
| DELETE | /tasks/:id  | Delete a task     |