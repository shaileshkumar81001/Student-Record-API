const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

// Load Config
dotenv.config();

// Initialize App
const app = express();

// Middleware to parse JSON bodies
app.use(express.json()); 
// -------------------

// Connect to Database
connectDB();

// Routes
app.use('/students', studentRoutes);

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});