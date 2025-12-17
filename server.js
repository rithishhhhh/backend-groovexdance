const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');
const signupRoutes = require('./routers/signuprouters');
const adminRoutes = require('./routers/adminRouters');
const classRoutes = require('./routers/classRouters');
const contactRoutes = require('./routers/contactRouters');
const enrollmentRoutes = require('./routers/enrollmentRouters');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api', signupRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', classRoutes);
app.use('/api', contactRoutes);
app.use('/api', enrollmentRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Backend API Server Running',
        endpoints: {
            signup: 'POST /api/signup',
            login: 'POST /api/login',
            users: 'GET /api/admin/users',
            stats: 'GET /api/admin/stats',
            deleteUser: 'DELETE /api/admin/users/:id'
        }
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('❌ Server Error:', error);
    res.status(500).json({
        success: false,
        message: 'Server error: ' + error.message
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 API: http://localhost:${PORT}`);
});