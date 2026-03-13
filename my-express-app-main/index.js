const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files from the "public" folder
app.use(express.static('public'));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Items list (in-memory store)
const items = ['Apple', 'Banana', 'Orange'];

// GET - Home route
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// GET - About route
app.get('/about', (req, res) => {
  res.send('About Us');
});

// GET - Items route
app.get('/items', (req, res) => {
  res.json(items);
});

// POST - Submit route
app.post('/submit', (req, res) => {
  const data = req.body;
  res.send(`Received: ${JSON.stringify(data)}`);
});

// POST - Add item route
app.post('/items', (req, res) => {
  const newItem = req.body.item;
  items.push(newItem);
  res.json(items);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});