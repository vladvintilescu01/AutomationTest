// app.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' }
];

let validUser = { email: 'test@example.com', password: '123456' };

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === validUser.email && password === validUser.password) {
    return res.json({ success: true, token: 'mock-token' });
  }
  return res.status(401).json({ success: false, message: 'Invalid credentials' });
});

app.get('/items', (req, res) => res.json(items));

app.post('/items', (req, res) => {
  const newItem = { id: Date.now(), name: req.body.name };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).send();
  item.name = req.body.name;
  res.json(item);
});

app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  items = items.filter(i => i.id !== id);
  res.status(204).send();
});

module.exports = app;
