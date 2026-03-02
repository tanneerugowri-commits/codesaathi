const express = require('express');
const router = express.Router();
const crypto = require('crypto');

// In-memory db (mock)
const users = [];

router.post('/signup', (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const existing = users.find(u => u.email === email || u.username === username);
    if (existing) {
        return res.status(400).json({ error: 'Username or email already exists.' });
    }

    const newUser = {
        id: crypto.randomUUID(),
        username,
        email,
        password, // Store plaintext for mock sake; hashing in prod
    };
    users.push(newUser);

    // Return mock token
    res.json({ token: `mock-token-${newUser.id}`, user: { id: newUser.id, username, email } });
});

router.post('/login', (req, res) => {
    const { usernameOrEmail, password } = req.body;

    const user = users.find(u =>
        (u.email === usernameOrEmail || u.username === usernameOrEmail) &&
        u.password === password
    );

    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials.' });
    }

    res.json({ token: `mock-token-${user.id}`, user: { id: user.id, username: user.username, email: user.email } });
});

module.exports = router;
