const mysql = require('mysql');
// Initialize pool
const pool = mysql.createPool({
    host: "",
    user: "",
    database: "",
    password: "",
}); 
pool.on('connection', function (connection) {
  
    connection.on('error', function (err) {
      console.error(new Date(), 'MySQL error-1', err.code);
    });
    connection.on('close', function (err) {
      console.error(new Date(), 'MySQL close-2', err);
    });
  
});
module.exports = pool;
