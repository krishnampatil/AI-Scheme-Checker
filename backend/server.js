console.log("1. Starting Server Script...");

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

console.log("2. Modules Loaded. Port from .env:", process.env.PORT);

// Import Routes (Verify these files exist!)
const schemeRoutes = require('./routes/schemeRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

console.log("3. Express App Created.");

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json({ limit: '50mb' }));

// ROUTES
app.use('/api/schemes', schemeRoutes);
app.use('/api', aiRoutes);

console.log("4. Routes and Middleware applied.");

// MONGODB
console.log("5. Attempting to connect to MongoDB...");
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ 6. MongoDB Connected Successfully");
    })
    .catch(err => {
        console.error("❌ 6. MongoDB Connection Error:", err);
    });

// SERVER START
const PORT = process.env.PORT || 5000;
console.log(`7. Attempting to start server on Port ${PORT}...`);

const server = app.listen(PORT, () => {
    console.log(`🚀 8. SUCCESS! Server running on http://localhost:${PORT}`);
});

// CATCH SILENT CRASHES
process.on('uncaughtException', (err) => {
    console.error('CRITICAL ERROR (Uncaught Exception):', err);
});