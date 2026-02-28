require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');

const apiRoutes = require('./routes/api');
const seoRoutes = require('./routes/seo');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware (Helmet)
app.use(helmet());

// Disable unnecessary headers
app.disable('x-powered-by');

// CORS setup
app.use(cors());

// Compression
app.use(compression());

// Body Parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rate Limiting (100 requests per 15 mins per IP)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { status: 'error', message: 'Too many requests, please try again later.' }
});
app.use(limiter);

// Routes
app.use('/api', apiRoutes);
app.use('/', seoRoutes);

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        status: 'success',
        message: 'Studyverse API is running perfectly!',
        timestamp: new Date().toISOString()
    });
});

// 404 Handler
app.use((req, res, next) => {
    res.status(404).json({
        status: 'error',
        message: 'API Route Not Found'
    });
});

// General Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        status: 'error',
        message: 'Internal Server Error'
    });
});

app.listen(PORT, () => {
    console.log(`Studyverse backend is running on port ${PORT}`);
});
