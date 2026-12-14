# Stage 12: AI log

## Tools

- Claude
- Visual Studio Code
- Git Bash
- Docker Desktop

## Main request

Implement Stage 12 of the vehicle maintenance management project using the professor's guide.

Package the whole application, not only the database: the frontend, the backend and MariaDB must start together with one command, docker compose up --build, on any computer with Docker.

## Key requests

### 1. Backend ready for containers

- Asked: Make the server wait for the database.
- Got: backend/src/server.js retries the connection up to 10 times, 3 seconds apart.
- Adapted: The existing JWT_SECRET check stays before the retries, and the messages stay in Romanian.

### 2. Backend image

- Asked: Write the Dockerfile for the backend.
- Got: backend/Dockerfile on node:22-alpine with npm ci --omit=dev, only src/ copied and the node user instead of root, plus backend/.dockerignore.
- Adapted: Nothing; the file is the same for every project theme.

### 3. Frontend image

- Asked: Write a multi-stage Dockerfile for the frontend and the nginx configuration.
- Got: frontend/Dockerfile that builds with Node and serves dist/ with nginx, frontend/nginx.conf with try_files, and frontend/.dockerignore.
- Adapted: VITE_API_URL is a build argument, because Vite writes it into the JavaScript files at build time.

### 4. Compose file

- Asked: Add the backend and frontend services to docker-compose.yml.
- Got: Three services, db, backend and frontend, with DB_HOST: db, CORS_ORIGIN on port 8080 and depends_on with service_healthy.
- Adapted: The container names start with mentenanta, the database is mentenanta, and the database port is no longer published.

### 5. Environment file

- Asked: Complete .env.example so that the app starts as it is.
- Got: JWT_SECRET, JWT_EXPIRES_IN, FRONTEND_PORT and BACKEND_PORT added, with a test secret longer than 32 characters.
- Adapted: The README explains that the values are only for testing and how to generate a real secret.

### 6. Start-from-zero test

- Asked: Check the project as a new user would.
- Got: A clean clone, cp .env.example .env and docker compose up --build, then login, a new item, a page refresh and docker compose down and up.
- Adapted: The README describes the same test step by step.

## What I learned

I learned the difference between an image, which is the packed recipe, and a container, which is a running image.

I learned that inside a compose network the service name is the address, so the backend connects to db and not to localhost.

I learned that the React code runs in the browser, so the API address must be the one seen from the computer, http://localhost:3001.

I learned how a multi-stage build keeps Node out of the final frontend image.

I learned why nginx needs try_files for React Router, otherwise refreshing a detail page gives a 404.

## Testing checklist

- docker compose config --services lists db, backend and frontend.
- On a clean clone, cp .env.example .env and docker compose up --build start all three services.
- The backend log shows "Conectat la MariaDB".
- With the database stopped, the backend retries and connects when the database starts.
- The backend container runs as the node user, and the frontend image contains no Node.
- http://localhost:8080 opens the app and login works.
- Refreshing http://localhost:8080/operatiuni/3 shows the detail page, not a 404.
- A new account and a new item remain after docker compose down and docker compose up -d.
- GET /operatiuni without a token returns 401 on port 3001.
- The repository contains .env.example and both package-lock.json files, but no .env.
