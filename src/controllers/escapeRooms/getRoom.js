// logic structure for getting the rooms

import sequelize from "../../config/db";
import express from "express";

const router = express.Router();

router.get("/api/rooms", (req, res) => {
  // const user = {};
  // const {} = user;
  res.send("Api Rooms");

  const room = sequelize.query("SELECT * FROM t_Rooms");
  res.status(200).json({ data: room });
});

export default router;
/*

export const getUser = (req, res) => {
  const { username } = req.params;
  // params = path parameters
  // ex of path parameter: api.pokemon/latias -> ! Params er det some er url parameteret

  const user = users.find((user) => user.username === username);
  //   users.filter(index).includes("b");
  //   res.json({
  //     message: `Fetched user: ${username} that includes the letter "b"`,
  //   });
  res.status(200).json({ data: user });
};
-----------

export const getAllUsers = async (req, res) => {
  // const users = sequelize.query("SELECT * FROM t_Person"); origin code to test, attempting something else
  // const users = sequelize.query(
  //   "INSERT INTO t_Person (Fornavn, Etternavn, Adresse, PostNr, PostSted, FDato) VALUES (Malin, Maarsdatter, Haalandsgate 5, 5002, OSLO, 26.05.1997)",
  // ); NOPE
  // !! Remember async in function name before req/res and await below, or it returns as promise
  const users = await sequelize.query("SELECT * FROM  t_Users"); // fetching all users from this with a snippet of sql commands

  // ex -> vil fungere, men er bedre måter å gjøre dette på.
  res.status(200).json({ data: users });
};


*/
