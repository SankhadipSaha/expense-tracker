const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const transactionRoutes = require('./routes/transactions');
const authRoutes = require('./routes/authRoutes');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Health check
app.get('/', (req, res) => {
    res.json({ message: 'Expense Tracker API is running' });
});

// Routes
app.use('/api/v1', transactionRoutes);
app.use('/api/v1/auth', authRoutes);

// Error handling (must come after routes)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// DB Connection, then start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
