const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'MERN Auth API is running' });
});

app.use('/api/auth', authRoutes);

module.exports = app;
