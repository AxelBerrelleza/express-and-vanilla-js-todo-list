import express, { application } from "express";

const app = express();
app.use(express.static("app"));
app.use(express.json());

const tareas = [];
let contadorParaId = 1;

app.get("/api/tasks", (req, res) => {
  res.send(tareas);
});

app.post("/api/tasks", (req, res) => {
  const nuevaTarea = req.body;
  if (!nuevaTarea.titulo || !nuevaTarea.descripcion || nuevaTarea.esCompletada === undefined)
    return res.status(400).json({ error: "Los datos enviados son incorrectos" });

  nuevaTarea.id = contadorParaId++;
  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

app.get("/api/tasks/:id", async (req, res) => {
  const tarea = tareas.find((tarea) => tarea.id === parseInt(req.params.id));
  if (!tarea)
    return res.status(404).json({ error: "Tarea no encontrada" });
  res.json(tarea);
});

app.put("/api/tasks/:id", async (req, res) => {
  if (req.body === undefined)
    return res.status(400).json({ error: "Los datos enviados son incorrectos" });
  const indiceDeTarea = tareas.findIndex(
    (tarea) => tarea.id === parseInt(req.params.id)
  );
  if (indiceDeTarea === -1)
    return res.status(404).json({ error: "Tarea no encontrada" });

  const tareaActual = tareas[indiceDeTarea];
  const tareaActualizada = {
    ...tareas[indiceDeTarea],
    titulo: req.body.titulo || tareaActual.titulo,
    descripcion: req.body.descripcion || tareaActual.descripcion,
    esCompletada: req.body.esCompletada !== undefined ? req.body.esCompletada : tareaActual.esCompletada,
  };
  tareas[indiceDeTarea] = tareaActualizada;
  res.json(tareaActualizada);
});

app.delete("/api/tasks/:id", async (req, res) => {
  const IndiceDeTarea = tareas.findIndex(
    (tarea) => tarea.id === parseInt(req.params.id)
  );
  if (IndiceDeTarea === -1)
    return res.status(404).json({ error: "Tarea no encontrada" });

  tareas.splice(IndiceDeTarea, 1);
  res.sendStatus(204);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});