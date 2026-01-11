import express, { application } from "express";

const app = express();
app.use(express.static("app"));
app.use(express.json());

const tareas = [];

app.get("/api/tasks", (req, res) => {
  res.send(tareas);
});

app.post("/api/tasks", (req, res) => {
  const nuevaTarea = req.body;
  if (!nuevaTarea.titulo || !nuevaTarea.descripcion || nuevaTarea.esCompletada === undefined)
    return res.status(400).json({ error: "Los datos enviados son incorrectos" });

  nuevaTarea.id = tareas.length + 1;
  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});