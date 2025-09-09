# FastAPI + React (Vite) Frontend

This is a minimal, production-friendly React app (Vite) that connects to your FastAPI backend.

## Features mapped to your API

- **Auth**
  - `/login` → email + password login; stores JWT; captures `role` from response.
  - Auto-injects `Authorization: Bearer <token>` on requests.

- **Users (admin only)**
  - List users → `GET /users/`
  - User by id → `GET /users/{id}`
  - Delete user → `DELETE /users/{id}`

- **Products**
  - Paginated list → `GET /products/?skip&limit` (expects `{total, skip, limit, data}`)
  - Product details → `GET /products/{id}`
  - Create (admin) → `POST /products/`
  - Update (admin) → `PUT /products/{id}`
  - Delete (admin) → `DELETE /products/{id}`

## Quickstart

```bash
# 1) Install
npm i

# 2) Configure backend URL
cp .env.example .env
# edit .env if needed

# 3) Run dev server
npm run dev
```

Open http://localhost:5173

> Make sure your FastAPI server has CORS enabled for the frontend origin.

## Notes

- The login flow expects `POST /login` to return `{ access_token, token_type, role }`.
- If your backend also supports `/login_with_form`, this frontend does not use it.
- Admin routes are guarded on the client using the `role` from the login response, **but** the backend remains the source of truth.
- Tweak UI styles in `src/styles.css`.
