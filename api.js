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

app.get("/api/tasks/:id", async (req, res) => {
  const tarea = tareas.find((tarea) => tarea.id === parseInt(req.params.id));
  if (!tarea)
    return res.status(404).json({ error: "Tarea no encontrada" });
  res.json(tarea);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});