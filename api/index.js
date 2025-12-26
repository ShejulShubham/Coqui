const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Allows your project to call this API

const quotes = [
  { text: "Optimism is the faith that leads to achievement.", author: "Helen Keller" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Your limitation—it's only your imagination.", author: "Unknown" }
];

app.get('/api/quote', (req, res) => {
  res.json(quotes);
});

module.exports = app;