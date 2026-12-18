// logic structure for booking

import sequelize from "../../config/db";
import express from "express";

const router = express.Router();

router.get("/api/bookings", (req, res) => {
  // const user = {};
  // const {} = user;
  res.send("API Bookings"); //Would this be admin view?

  const booking = sequelize.query("SELECT * FROM t_Bookings");
  res.status(200).json({ data: booking });
});

export default router;
