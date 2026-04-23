const { createPool, Connection } = require('mysql2');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const PoolConnection  = mysql.createPool({
    user: process.env.user,
    host: process.env.host,
    database: process.env.database,
    password: process.env.password
});

async function TestConnection() {
    try
    {
    const connection = await PoolConnection.getConnection();
    console.log('Соединение с бд есть');
    connection.release();
    return true
    

}
catch(error)
{
    console.log('Ошибка подключения к бд', error.message);
    return false;
}
}

TestConnection();


module.exports = PoolConnection;