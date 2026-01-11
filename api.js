import express, { application } from "express";

const app = express();
app.use(express.static("app"));
app.use(express.json());

const tareas = [];

app.get("/api/tasks", (req, res) => {
  res.send(tareas);
});

app.post("/api/tasks", (req, res) => {
  const tarea = req.body;
  tareas.push(tarea);
  res.send(tareas);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});