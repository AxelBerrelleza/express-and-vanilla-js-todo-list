## Requisitos
1. Node version 24
## Pasos para usar la app TODO List
Después de clonar el repositorio, ejecutar en la terminal:
```bash
# 1. Instalar dependencias
npm ci
# 2. levantar servidor
npm start
```
Ahora se puede dirigir al navegador en http://localhost:3000

Al iniciar la app solo existirá un titulo y el botón para iniciar a agregar tareas, 
este botón se encuentra en la parte inferior derecha.

Las tareas creadas contaran con interacciones mediante botones en la misma fila. 
Las interacciones son:
1. Cambiar el estado de la tarea (Pendiente y Completada)
2. Editar la tarea
3. Eliminar la tarea