# Track Frontend

Frontend for the Track project and task tracker. Built with React, Vite and Tailwind.

The backend is in the `track-projectand-task-tracker-backend` repo.

## How to run

1. Start the backend first (it runs on http://localhost:8080).
2. Install the packages:

```
npm install
```

3. Start the frontend:

```
npm run dev
```

4. Open http://localhost:5173

## Note

The backend does not allow CORS, so `vite.config.js` sends every `/api` request to `localhost:8080`.
