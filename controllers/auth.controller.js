const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();
const pool = require('../config/db');



router.post('/reg', async (req, res) => {
const { email, login, password } = req.body;

if(!email || !login || !password)
{
    return res.status(400).json({ message: 'Заполните поля'})
};

try
{
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if(existing.length > 0)
    {
        return res.status(400).json({message: 'Такой пользователь уже существует'})
    }

    const hashpassd = await bcrypt.hash(password, 10);

    const [result] = await pool.query('INSERT INTO users (email, login, password) VALUES (?, ?, ?)', [email, login, hashpassd]);

    res.status(200).json({
        message: 'Регистрация выполнина успешно',
        userId: result.insertId
    });
}catch(error)
{
console.log(error);
res.status(500).json({error: 'Ошибка сервера'})
}
});

module.exports = router;