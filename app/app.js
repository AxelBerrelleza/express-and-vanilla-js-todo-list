const URL_API_TAREAS = "/api/tasks/";

const modal = document.querySelector("#modal");
const btnAgregar = document.querySelector("#agregar-tarea");
const btnCerrar = document.querySelector("#cerrar-modal");
const form = document.querySelector("#formulario-de-tarea");
const inputTitulo = document.querySelector("#titulo-de-tarea");
const listaTareasEl = document.querySelector("#tareas .lista-de-tareas");
let tareas = [];
const CAMBIAR_TAREA_CLASS_NAME = 'cambiar-completada-accion';
const ELIMINAR_CLASS_NAME = 'eliminar-accion';
const EDITAR_CLASS_NAME = 'editar-accion';

const mostrarAviso = ({ contenido, esError = false } = avisoData) => {
  const avisoContenido = document.querySelector("#caja-de-aviso .aviso-contenido");
  avisoContenido.textContent = contenido;
  const cajaAviso = document.querySelector("#caja-de-aviso");
  cajaAviso.classList.remove('invisible');
  setTimeout(() => cajaAviso.classList.add('invisible'), 3000);
  if (esError) {
    cajaAviso.classList.add('error');
    cajaAviso.classList.remove('success');
  } else {
    cajaAviso.classList.add('success');
    cajaAviso.classList.remove('error');
  }
}

const solicitudAjax = async (url, options = {}) => {
  if (options.body)
    options.body = JSON.stringify(options.body);
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'GET',
    ...options,
  });
  const data = await response.json();
  if (!response.ok)
    mostrarAviso({ contenido: data.error, esError: true });

  return data;
}

const agregarTareaAListaHtml = ({ id, titulo, descripcion, esCompletada } = tarea) => {
  tareas.push({ id, titulo, descripcion, esCompletada });
  const itemElement = document.createElement('li');
  itemElement.dataset.id = id;
  const iconElement = document.createElement('i');
  if (esCompletada) {
    itemElement.classList.add('completada');
    iconElement.className = 'fa-solid fa-square-check';
  } else {
    iconElement.className = 'fa-regular fa-square';
  }
  const btnEsCompletada = document.createElement('button');
  btnEsCompletada.className = `btn-icono ${CAMBIAR_TAREA_CLASS_NAME}`;
  btnEsCompletada.appendChild(iconElement.cloneNode());
  itemElement.appendChild(btnEsCompletada);

  const spanConTexto = document.createElement('span');
  spanConTexto.textContent = titulo;
  itemElement.appendChild(spanConTexto);

  const contenedorDeAcciones = document.createElement('div');
  const btnEditar = document.createElement('button');
  btnEditar.className = `btn-icono ${EDITAR_CLASS_NAME}`;
  iconElement.className = 'fa-solid fa-pen-to-square';
  btnEditar.appendChild(iconElement.cloneNode());
  contenedorDeAcciones.appendChild(btnEditar);

  const btnEliminar = document.createElement('button');
  btnEliminar.className = `btn-icono ${ELIMINAR_CLASS_NAME}`
  iconElement.className = 'fa-solid fa-trash';
  btnEliminar.appendChild(iconElement.cloneNode());
  contenedorDeAcciones.appendChild(btnEliminar);

  itemElement.appendChild(contenedorDeAcciones);

  listaTareasEl.appendChild(itemElement);
}

const cargarTareas = async () => {
  const tareasDeRequest = await solicitudAjax(URL_API_TAREAS);
  if (!tareasDeRequest)
    return;

  tareasDeRequest.forEach(tarea => {
    agregarTareaAListaHtml(tarea);
  });
}

btnAgregar.addEventListener('click', () => {
  document.querySelector('#encabezado-modal').textContent =
    "Nueva tarea";
  modal.showModal();
  inputTitulo.focus();
  form.dataset.estado = 'creando';
});
btnCerrar.addEventListener('click', () => modal.close());
modal.addEventListener('close', () => {
  form.reset();
});

const crearTarea = async (formData) => {
  const data = await solicitudAjax(URL_API_TAREAS, {
    method: 'POST',
    body: {
      titulo: formData.get('titulo-de-tarea'),
      descripcion: formData.get('descripcion-de-tarea'),
      esCompletada: false
    }
  });
  // console.log(data);
  if (data.error)
    return;

  mostrarAviso({ contenido: 'Tarea agregada con éxito' });
  agregarTareaAListaHtml(data);
}

const editarTarea = async (formData) => {
  const idTarea = form.dataset.id;
  const data = await solicitudAjax(URL_API_TAREAS + idTarea, {
    method: 'PUT',
    body: {
      titulo: formData.get('titulo-de-tarea'),
      descripcion: formData.get('descripcion-de-tarea'),
    }
  });
  if (data.error)
    return;

  const tareaEl = listaTareasEl.querySelector(`li[data-id="${idTarea}"]`);
  tareaEl.querySelector('span').textContent = data.titulo;
  mostrarAviso({ contenido: 'Tarea editada con éxito' });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  // console.log(Object.fromEntries(formData.entries()));
  if (form.dataset.estado === 'creando')
    crearTarea(formData);
  else if (form.dataset.estado === 'editando')
    editarTarea(formData);

  modal.close();
  btnAgregar.focus();
});

const targetPerteneceABotonConClase = (target, accionsClassName) => {
  if (target.classList.contains(accionsClassName))
    return true;

  if (
    target.tagName == 'svg' &&
    target.parentNode.classList.contains(accionsClassName)
  ) return true;

  if (
    target.tagName == 'path' &&
    target.parentNode.parentNode.classList.contains(accionsClassName)
  ) return true;

  return false;
}

const cambiarEstadoATarea = async (tareaEl) => {
  const idTarea = tareaEl.dataset.id;
  const esCompletada = tareaEl.classList.contains('completada');
  const responseData = await solicitudAjax(URL_API_TAREAS + idTarea, {
    method: 'PUT',
    body: {
      esCompletada: !esCompletada
    }
  });
  if (responseData.error)
    return;

  const iconoEl = document.createElement('i');
  iconoEl.className =
    esCompletada ? 'fa-regular fa-square' : 'fa-solid fa-square-check';
  const btnCambiarCompletada = tareaEl.querySelector(`.${CAMBIAR_TAREA_CLASS_NAME}`);
  btnCambiarCompletada.replaceChild(iconoEl, btnCambiarCompletada.firstChild);

  tareaEl.classList.toggle('completada');
}

const eliminarTarea = async (tareaEl) => {
  const idTarea = tareaEl.dataset.id;
  const response = await fetch(URL_API_TAREAS + idTarea, {
    method: 'DELETE'
  });
  if (!response.ok)
    return;

  tareaEl.remove();
  mostrarAviso({ contenido: 'Tarea eliminada con éxito' });
  btnAgregar.focus()
};

listaTareasEl.addEventListener('click', async (event) => {
  console.log(event.target.tagName);
  if (targetPerteneceABotonConClase(event.target, CAMBIAR_TAREA_CLASS_NAME))
    cambiarEstadoATarea(event.target.closest('li[data-id]'));
  else if (targetPerteneceABotonConClase(event.target, ELIMINAR_CLASS_NAME))
    eliminarTarea(event.target.closest('li[data-id]'));
  else if (targetPerteneceABotonConClase(event.target, EDITAR_CLASS_NAME)) {
    const idTarea = event.target.closest('li[data-id]').dataset.id;
    const tarea = await solicitudAjax(URL_API_TAREAS + idTarea);
    if (tarea.error)
      return;

    document.querySelector('#encabezado-modal').textContent =
      `Editar tarea: ${idTarea}`;
    form.dataset.estado = 'editando';
    form.dataset.id = idTarea;
    const inputTitulo = document.querySelector('#titulo-de-tarea');
    const inputDescripcion = document.querySelector('#descripcion-de-tarea');
    inputTitulo.value = tarea.titulo;
    inputDescripcion.value = tarea.descripcion;
    modal.showModal();
    inputTitulo.focus();
  }
});

cargarTareas();
btnAgregar.focus();
