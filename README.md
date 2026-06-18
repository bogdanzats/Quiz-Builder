# Quiz Builder

A full-stack quiz creation platform. Users can build quizzes with multiple question
types, browse all quizzes in a dashboard, and inspect any quiz in detail.

- **Backend:** Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, React Hook Form, Zod

## Project structure

```
quiz-builder/
├── backend/              # Express + Prisma API
│   ├── prisma/           # schema & migrations
│   └── src/
│       ├── quizzes/      # routes, controller, service, zod schema
│       ├── middleware/   # error handler
│       ├── lib/          # prisma client, async handler
│       └── app.ts        # express app
├── frontend/             # Next.js App Router app
│   └── src/
│       ├── app/          # /, /create, /quizzes, /quizzes/[id]
│       ├── components/   # QuizForm, QuestionEditor, QuestionView
│       └── lib/          # api client, types, zod schema
├── package.json          # root scripts to run both apps at once
└── README.md
```

## Supported question types

- **Boolean** — a true/false answer
- **Input** — a short text answer
- **Checkbox** — multiple choice with one or more correct options

## Prerequisites

- Node.js 18+ (developed on Node 22)
- A running PostgreSQL instance

## Quick start

From the repository root:

```bash
# 1. install dependencies for root, backend and frontend
npm run install:all

# 2. configure environment files
cp backend/.env.example backend/.env        # then set DATABASE_URL
cp frontend/.env.example frontend/.env.local

# 3. create the database schema (creates the DB if it does not exist)
npm --prefix backend run prisma:migrate

# 4. run backend (:4000) and frontend (:3000) together
npm run dev
```

Then open <http://localhost:3000>.

> On Windows PowerShell, replace `cp` with `Copy-Item`.

Root scripts:

| Script              | Description                                        |
| ------------------- | -------------------------------------------------- |
| `npm run dev`         | Run backend and frontend concurrently              |
| `npm run install:all` | Install dependencies in root, backend and frontend |

## Database setup

The app uses PostgreSQL. Set the connection string in `backend/.env` (see below). The
schema (tables) is managed by Prisma migrations — you do **not** create tables manually.
`prisma migrate` will also create the database itself if your user has permission;
otherwise create an empty database first:

```sql
CREATE DATABASE quiz_builder;
```

## Backend (run individually)

```bash
cd backend
npm install
cp .env.example .env          # set DATABASE_URL

npm run prisma:generate       # generate the Prisma client
npm run prisma:migrate        # apply migrations (creates tables)

npm run dev                   # API on http://localhost:4000
```

`backend/.env` variables:

| Variable       | Description                            | Example                                                                     |
| -------------- | -------------------------------------- | --------------------------------------------------------------------------- |
| `DATABASE_URL` | PostgreSQL connection string           | `postgresql://postgres:postgres@localhost:5432/quiz_builder?schema=public`   |
| `PORT`         | API port                               | `4000`                                                                       |
| `CORS_ORIGIN`  | Allowed frontend origin(s), comma-sep. | `http://localhost:3000`                                                      |

### API endpoints

| Method   | Path           | Description                                       | Success |
| -------- | -------------- | ------------------------------------------------- | ------- |
| `POST`   | `/quizzes`     | Create a quiz with its questions                  | `201`   |
| `GET`    | `/quizzes`     | List quizzes with title and question count        | `200`   |
| `GET`    | `/quizzes/:id` | Get a single quiz with all questions and options  | `200`   |
| `DELETE` | `/quizzes/:id` | Delete a quiz                                      | `204`   |

Invalid payloads return `400` with validation details; unknown ids return `404`.

## Frontend (run individually)

```bash
cd frontend
npm install
cp .env.example .env.local    # defaults to http://localhost:4000

npm run dev                   # app on http://localhost:3000
```

`frontend/.env.local` variables:

| Variable              | Description         | Example                 |
| --------------------- | ------------------- | ----------------------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the API | `http://localhost:4000` |

### Pages

- `/create` — build a quiz: add a title and one or more questions, dynamically add/remove
  questions and options, submit to the API.
- `/quizzes` — list all quizzes with their question count; each item links to its detail
  page and has a delete button.
- `/quizzes/[id]` — read-only view of a quiz and its questions.

## Creating a sample quiz

With both servers running, open <http://localhost:3000/create> and build a quiz through
the UI. Alternatively, call the API directly:

```bash
curl -X POST http://localhost:4000/quizzes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "General knowledge",
    "questions": [
      { "type": "BOOLEAN", "text": "The sky is blue.", "booleanAnswer": true },
      { "type": "INPUT", "text": "Capital of France?", "inputAnswer": "Paris" },
      {
        "type": "CHECKBOX",
        "text": "Which are prime numbers?",
        "options": [
          { "text": "2", "isCorrect": true },
          { "text": "3", "isCorrect": true },
          { "text": "4", "isCorrect": false }
        ]
      }
    ]
  }'
```

## Code quality

Both packages are configured with ESLint and Prettier.

```bash
# in backend/ or frontend/
npm run lint
npm run format
```

## Notes

- `.env` files are git-ignored; only the `.env.example` templates are committed.
- Validation runs on both sides: in the browser (UX) and on the API (Zod), so the
  database never receives invalid data.
