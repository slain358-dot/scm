# SCM server modules

- `config.js` loads `.env` and exposes paths, port, upload limits, and AI settings.
- `database.js` creates and migrates the SQLite schema.
- `user-repository.js` contains CRUD operations for registered users.
- `security.js` contains password hashing and the in-memory session store.
- `http-utils.js` handles request bodies, multipart uploads, static files, CORS, and responses.
- `ai-client.js` communicates with Gemini, Groq, or OpenAI-compatible APIs.

`../server.js` remains the entry point and contains SCM domain rules and API route handlers.
