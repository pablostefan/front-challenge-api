# Front Challenge API

Mock API server for a front-end coding challenge (category list with `parentId` recursion). Imported from GitHub.

## Stack
- Node.js 20 + Express 5, CORS enabled
- Entry point: `src/server.js`
- Mock data: `src/data.js`

## Running on Replit
- Workflow "Start application" runs `PORT=5000 node src/server.js` (Replit's webview requires port 5000; the app defaults to 3000 otherwise).
- Endpoint: `GET /api/categories?scenario={normal|empty|invalid|error|slow}`

## User preferences
- Project was imported and intentionally left as-is (no code changes) per user request; only a Replit workflow was added so it runs in the preview.
