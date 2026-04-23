const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv').config();
const PORT = process.env.PORT || 3000;
const app = express();
const pool = require('./config/db');
const authRoutes = require('./controllers/auth.controller')
app.use(cors());

app.get('/', (req, res) => {
    res.status(200).json({message: 'Сервер работает стабильно, все хорошо'});
});

app.use('/api/auth', authRoutes);


app.listen(PORT, (req, res) => {
    console.log(`Сервер работает на порту: ${PORT}`)
});
