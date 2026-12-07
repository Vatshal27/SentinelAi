// Disposable SentinelAI UI acceptance fixture. Contains harmless patterns for scanner flow testing.
const express = require('express');
const app = express();
app.get('/health', (_req, res) => res.json({ ok: true }));
app.get('/search', (req, res) => res.send(`Search: ${req.query.q || ''}`));
app.listen(4179, '127.0.0.1');
