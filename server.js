const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('frontend'));

// GET all users
app.get('/api/users', (req, res) => {
    db.all('SELECT * FROM users', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// POST new user
app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;
    db.run('INSERT INTO users (name, email, age) VALUES (?, ?, ?)', [name, email, age], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ id: this.lastID, ...req.body });
    });
});

// PUT update user
app.put('/api/users/:id', (req, res) => {
    const { name, email, age } = req.body;
    db.run('UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?', [name, email, age, req.params.id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'User not found' });
            return;
        }
        res.json({ id: req.params.id, name, email, age });
    });
});

// DELETE user
app.delete('/api/users/:id', (req, res) => {
    db.run('DELETE FROM users WHERE id = ?', req.params.id, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(204).send();
    });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server gliding on http://localhost:${PORT}`));