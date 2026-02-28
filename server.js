const express = require('express');
require('dotenv').config();

const app= express();
// Middleware to parse JSON
app.use(express.json());

// Custom middleware to log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next(); // pass to next handler(required!)
});

app.get('/', (req, res) => res.send('My week 2 API!'));

app.post('/user', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) { return res.status(400).json({error: 'Missing fields' }); }
  // simulate DB save
  res.status(201).json({ message: `Hello: ${name} (${email})` });
});

app.get('/user/:id', (req, res) =>{
  res.json({ id: req.params.id, profile: 'OFN'});
});

// start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`API live on port ${PORT}`));