const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Basic Routes
app.get('/', (req, res) => {
    res.send('CMS Backend Server is Running...');
});

// API Routes
app.get('/api/status', (req, res) => {
    res.json({ status: 'Connected', message: 'Backend is communicating successfully' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
