import express from "express";

const app = express();
app.use(express.static("app"));

app.get("/api/", (req, res) => {
  res.send({ message: "Hello World!" });
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});