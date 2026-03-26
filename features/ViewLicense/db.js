const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: 'prazise.com.mx',
  user: 'prazisec_softcolpo',
  password: '(ledH;BE+CppGYe8=9',
  database: 'prazisec_licensev2',
});

module.exports = connection;