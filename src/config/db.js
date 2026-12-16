// Configuring the connection to the SQL database server.

//Importing sequelize

import { Sequelize } from "sequelize";

console.log("Database detaljer:", process.env.DB_NAME, process.env.DB_DIALECT);

const sequelize = new Sequelize();
// //npm i dotenv
// SEt up All connections with f-ex  process.env.DB_NAME,
