const { Sequelize } = require('sequelize');
require('dotenv').config();

const db = new Sequelize(
  process.env.dbname,       // database
  process.env.dbusername,   // username
  process.env.dbpassword,   // password
  {
    host: process.env.host, // host
    dialect: "mysql",
  }
);

module.exports = db;