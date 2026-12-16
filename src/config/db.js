// Configuring the connection to the SQL database server.

//Importing sequelize

import { Sequelize } from "sequelize";

console.log("Database detaljer:", process.env);

const sequelize = new Sequelize();
