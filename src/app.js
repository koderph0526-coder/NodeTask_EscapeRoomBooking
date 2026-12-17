// import "dotenv/config";
// Go to npmjs -> Search for express and find guide for setup.

import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

//TO DO :D
//Function for booking av rom

//GET    /api/rooms
app.get("/api/rooms", (req, res) => {
  // const user = {};
  // const {} = user;
  res.send("Api Rooms");
});

//

//GET    /api/rooms/:id

app.get("/api/rooms/:id", (req, res) => {
  res.send(`Rooms by Id: ${req.params.id}`);
  // google.com/bilder/sander.png -> sander.png er path parameter
  // google.com/bilder?limit=10 ->
});

//POST   /api/rooms
app.post("/api/rooms", (req, res) => {
  res.send("posting Rooms");
});

//PUT    /api/rooms/:id
app.put("/api/rooms/:id", (req, res) => {
  res.send("putting rooms");
});

//DELETE /api/rooms/:id
app.delete("/api/rooms/:id", (req, res) => {
  res.send("room deleted");
});

app.listen(3008, () => {
  console.log("Server is running on http://localhost:3008");
});
