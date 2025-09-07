const dotenv = require('dotenv');
const MongoClient = require('mongodb').MongoClient;
dotenv.config();

const dbConnect = {};

let _db;

dbConnect.initDb = (callback) => {
  if (_db) {
    console.log('Database is already initialized!');
    return callback(null, _db);
  }
  MongoClient.connect(process.env.MONGODB_URI)
    .then((client) => {
      _db = client;
      callback(null, _db);
    })
    .catch((err) => {
      callback(err);
    });
};

dbConnect.getDb = () => {
  if (!_db) {
    throw Error('Database not initialized');
  }
  return _db;
};

module.exports = dbConnect;