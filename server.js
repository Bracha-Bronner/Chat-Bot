
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const registerRoutes = require('./routes/register');
const loginRoutes = require('./routes/login');

const app = express();

app.use(cors());
app.use(express.json()); 

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mentalica';

mongoose
  .connect(mongoUri)  
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.use('/auth', authRoutes);
app.use('/register', registerRoutes);
app.use('/login', loginRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
