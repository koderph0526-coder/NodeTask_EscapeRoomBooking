// Configuring the connection to the SQL database server.

//Importing sequelize

import { Sequelize } from "sequelize";

console.log("Database detaljer:", process.env.DB_NAME, process.env.DB_DIALECT);

const sequelize = new Sequelize(
  // //npm i dotenv - to fetch password and other info from .env in a secure way
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT, //this helps browser understand that we use mssql
  },
);

export default sequelize;
