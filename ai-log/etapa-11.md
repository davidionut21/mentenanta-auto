# Stage 11: AI log

## Tools

- Claude
- Visual Studio Code
- Git Bash
- Docker Desktop
- Node.js, Express, MariaDB and React

## Main request

Implement Stage 11 of the vehicle maintenance management project using the professor's guide.

Add user accounts with register, login and logout, store passwords as bcrypt hashes, protect the server routes with a JWT middleware and make every operation belong to the user who created it.

## Key requests

### 1. Packages and secret

- Asked: Add the authentication packages and the JWT secret.
- Got: bcryptjs, jsonwebtoken, JWT_SECRET and JWT_EXPIRES_IN in backend/.env.example.
- Adapted: server.js refuses to start if JWT_SECRET is missing or shorter than 32 characters.

### 2. Demo users

- Asked: Replace the Stage 10 demo user with two users with real password hashes.
- Got: Ana Demo and Bogdan Demo in database/schema.sql, both with the password parola123 stored as a bcrypt hash.
- Adapted: The six maintenance operations were split, three for Ana and three for Bogdan, so the data separation is visible.

### 3. Authentication routes

- Asked: Create register, login and current user routes.
- Got: backend/src/routes/auth.js with POST /auth/register, POST /auth/login and GET /auth/me.
- Adapted: The password hash is never sent to the client, a wrong email and a wrong password get the same message, and a duplicate email returns 409.

### 4. Middleware

- Asked: Protect the operations routes.
- Got: backend/src/middleware/auth.js with requireAuth, which verifies the Bearer token and sets req.user.
- Adapted: /operatiuni requires a token, while /categorii stays public.

### 5. Data ownership

- Asked: Make each user see only their own operations.
- Got: DEMO_USER_ID replaced by req.user.id in every query of backend/src/routes/operatiuni.js.
- Adapted: Another user's operation returns 404 on read, update and delete; a user_id sent in the body is ignored.

### 6. Frontend authentication

- Asked: Add login, register and logout in React.
- Got: An authentication context, a protected route component, login and register pages, and the token sent automatically by api.js.
- Adapted: useAuth is in its own file so the lint rule passes without disabling it; the pages and the header buttons keep the orange and graphite design.

## What I learned

I learned how bcrypt stores passwords as hashes with a random salt and how a password is checked without decrypting it.

I learned how a JWT is signed and why its content can be read but not changed without the secret.

I learned how an Express middleware protects routes and passes the current user to the next handler.

I learned why the user id must come only from the token and never from data sent by the client.

I learned how React Context, protected routes and localStorage keep a user logged in after a page refresh.

## Testing checklist

- The server refuses to start without JWT_SECRET.
- Register creates an account and the database stores only a $2b$ bcrypt hash.
- A duplicate email returns 409, a short password and an invalid email return 400.
- A wrong password and an unknown email return 401 with the same message.
- GET /operatiuni without a token and with an invalid token returns 401.
- Ana sees operations 1, 2 and 3; Bogdan sees operations 4, 5 and 6.
- Ana gets 404 on GET, PATCH and DELETE for operation 4.
- A user_id sent in the POST body is ignored.
- Opening /operatiuni/1 without an account redirects to /login, and after login the app returns to /operatiuni/1.
- A page refresh keeps the session and the Ieșire button closes it.
- An invalid saved token logs the user out automatically.
- npm run lint and npm run build pass in frontend/.
