# Stage 10: AI log

## Tools

- Claude
- Visual Studio Code
- Git Bash
- Docker Desktop
- Node.js, Express and MariaDB

## Main request

Implement Stage 10 of the vehicle maintenance management project using the professor's guide.

Move the operations from the in-memory array into a MariaDB database running in Docker, use parameterized queries and a JOIN, and add editing on the detail page to complete CRUD.

## Key requests

### 1. Database in Docker

- Asked: Create the Docker Compose configuration for MariaDB.
- Got: docker-compose.yml with mariadb:11.4, a named volume, a healthcheck and passwords read from .env.
- Adapted: The container, database and application user are named mentenanta.

### 2. Schema

- Asked: Write the schema with users, categories and the main entity table.
- Got: database/schema.sql with primary keys, foreign keys, ENUM and BOOLEAN.
- Adapted: The entity table is operatiuni, with the existing fields operation, description, completed and type. Categories are vehicle systems: Motor, Frâne, Anvelope, Sistem electric.

### 3. Backend connection

- Asked: Connect Express to MariaDB.
- Got: backend/src/db.js with a mysql2 connection pool and a SELECT 1 check in server.js.
- Adapted: The server stops with a clear message if the database is not reachable.

### 4. Routes on the database

- Asked: Rewrite the REST routes to use SQL.
- Got: Parameterized queries, a LEFT JOIN with categorii and a new GET /categorii route.
- Adapted: The routes stay under /operatiuni so tw.json and the frontend keep working. BOOLEAN values are converted from 0/1 to true/false.

### 5. Validation and errors

- Asked: Validate the category and handle invalid foreign keys.
- Got: categorie_id validation in validation.js and an HTTP 400 response for ER_NO_REFERENCED_ROW_2.
- Adapted: Client errors such as invalid JSON are no longer printed as stack traces in the terminal.

### 6. Reusable form

- Asked: Use the same form for adding and editing.
- Got: OperatiuneForm with initial values, a category select and an onSubmit function.
- Adapted: In edit mode the form also shows the description and the completed checkbox, one field per row.

### 7. Detail page

- Asked: Add editing and deleting on the detail page.
- Got: Display mode and edit mode, PATCH on save, confirmation and redirect on delete.
- Adapted: The existing orange and graphite style was kept; the page also shows the category and creation date.

## What I learned

I learned how Docker Compose starts a database with a fixed version and keeps data in a volume.

I learned how primary and foreign keys connect tables and what ON DELETE CASCADE and ON DELETE SET NULL do.

I learned why parameterized queries with ? prevent SQL injection.

I learned how LEFT JOIN brings the category name and keeps operations without a category.

I learned how one React form can be reused for both creating and editing data.

## Testing checklist

- Database starts with docker compose up -d and becomes healthy.
- The LEFT JOIN query shows category names and NULL for the operation without a category.
- The backend prints "Conectat la MariaDB" on start.
- The backend stops with a clear message when the database is stopped.
- GET /categorii returns the four categories.
- POST with categorie_id 99 returns 400.
- An operation name containing DROP TABLE is saved as text with 201.
- GET /operatiuni/1%20OR%201=1 returns 400.
- Add, toggle, edit and delete work from the interface.
- Data remains after restarting the backend and the container.
- docker compose down -v followed by up -d restores the initial data.
- npm run lint and npm run build pass in frontend/.