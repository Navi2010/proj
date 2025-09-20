var mysql = require('mysql');

var con = mysql.createConnection({
    host:'sql5.freesqldatabase.com',
    user:'sql5799396',
    password: 'wG3M4iDZFb',
    database: 'sql5799396'
});

con.connect(function(err) {
    if (err) throw err;
    console.log('Connected!');
    var sql = "CREATE TABLE Baking(How_Many INT, Cakes VARCHAR(255), Cookies VARCHAR(255), Brownies VARCHAR(255))";
    con.query(sql, function(err, result){
        if(err) throw err;
        console.log('Table has been created in the database')
    });
});