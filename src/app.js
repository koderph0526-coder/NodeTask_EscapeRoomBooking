// import "dotenv/config";
// Go to npmjs -> Search for express and find guide for setup.

import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(3008, () => {
  console.log("Server is running on http://localhost:3008");
});

//TO DO :D
//Function for booking av rom

//GET    /api/rooms
app.get("/api/rooms", (req, res) => {
  const user = {};
  const {} = user;
  res.send("Api Rooms");
});

//

//GET    /api/rooms/:id

app.get("/api/rooms/:id", (req, res) => {
  res.send(`Rooms by Id: ${req.params.id}`);
  // google.com/bilder/sander.png -> sander.pang er path parameter
  // google.com/bilder?limit=10 ->
});

//POST   /api/rooms

//PUT    /api/rooms/:id

//DELETE /api/rooms/:id
