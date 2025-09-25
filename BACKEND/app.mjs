import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("The app is running!");
});

export default app;
