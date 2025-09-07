/* ***********************
 * Require Statements
 * ***********************/
const express = require('express');
const bodyParser = require('body-parser');
const MongoClient = require('mongodb').MongoClient;
const mongodb = require('./database/connect');
const path = require('path');

/* ***********************
 * App Variables
 * ***********************/
const app = express();
const professionalRoute = require('./routes/professional');
const port = process.env.PORT || 8080;

/* ***********************
  * Middleware
  * ***********************/
 // body-parser
app.use(bodyParser.json())
  .use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    next();
  });

/* ***********************
  * Routes
  * ***********************/
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/professional', professionalRoute);

/* ***********************
  * Database Connection
  * ***********************/
mongodb.initDb((err, mongodb) => {
  if (err) {
    console.log(err);
  } else {
    app.listen(port, () => {
      console.log(`Connected to DB and listening on ${port}`);
    });
  }
});
