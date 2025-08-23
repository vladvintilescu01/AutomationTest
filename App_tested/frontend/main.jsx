
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');


  const login = async () => {
    const res = await fetch('http://localhost:3001/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (res.ok) {
      setLoggedIn(true);
      fetchItems();
    } else {
      alert('Login failed');
    }
  };

  const fetchItems = async () => {
    const res = await fetch('http://localhost:3001/items');
    const data = await res.json();
    setItems(data);
  };

  const addItem = async () => {
    const res = await fetch('http://localhost:3001/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    const data = await res.json();
    setItems([...items, data]);
    setName('');
  };

  const updateItem = async (id) => {
  const res = await fetch(`http://localhost:3001/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: editingName })
  });
  const updated = await res.json();
  setItems(items.map(i => (i.id === id ? updated : i)));
  setEditingId(null);
  };

  const deleteItem = async (id) => {
    await fetch(`http://localhost:3001/items/${id}`, { method: 'DELETE' });
    setItems(items.filter(item => item.id !== id));
  };

  if (!loggedIn) {
    return (
      <div>
        <h2>Login</h2>
        <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Item List</h2>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Item name" />
      <button onClick={addItem}>Add</button>
      <ul>
        {items.map(i => (
          <li key={i.id}>
            {editingId === i.id ? (
              <>
                <input value={editingName} onChange={e => setEditingName(e.target.value)} />
                <button onClick={() => updateItem(i.id)}>Save</button>
              </>
            ) : (
              <>
                {i.name} <button onClick={() => {
                  setEditingId(i.id);
                  setEditingName(i.name);
                }}>Edit</button>
                <button onClick={() => deleteItem(i.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
