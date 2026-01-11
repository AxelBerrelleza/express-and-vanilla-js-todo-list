const URL_API_TAREAS = "/api/tasks/";

const modal = document.querySelector("#modal");
const btnAgregar = document.querySelector("#agregar-tarea");
const btnCerrar = document.querySelector("#cerrar-modal");
const form = document.querySelector("#formulario-de-tarea");
const inputTitulo = document.querySelector("#titulo-de-tarea");
const listaTareasEl = document.querySelector("#tareas .lista-de-tareas");
let tareas = [];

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

const agregarTareaAListaHtml = ({ titulo, descripcion, esCompletada } = tarea) => {
  tareas.push({ titulo, descripcion, esCompletada });
  const itemElement = document.createElement('li');
  const iconElement = document.createElement('i');
  if (esCompletada) {
    itemElement.classList.add('completada');
    iconElement.className = 'fa-solid fa-square-check';
  } else {
    iconElement.className = 'fa-regular fa-square';
  }
  const btnEsCompletada = document.createElement('button');
  btnEsCompletada.classList.add('btn-icono')
  btnEsCompletada.appendChild(iconElement.cloneNode());
  itemElement.appendChild(btnEsCompletada);

  const spanConTexto = document.createElement('span');
  spanConTexto.textContent = titulo;
  itemElement.appendChild(spanConTexto);

  const contenedorDeAcciones = document.createElement('div');
  const btnEditar = document.createElement('button');
  btnEditar.classList.add('btn-icono')
  iconElement.className = 'fa-solid fa-pen-to-square';
  btnEditar.appendChild(iconElement.cloneNode());
  contenedorDeAcciones.appendChild(btnEditar);

  const btnEliminar = document.createElement('button');
  btnEliminar.classList.add('btn-icono')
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
  modal.showModal();
  inputTitulo.focus();
});
btnCerrar.addEventListener('click', () => modal.close());
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  // console.log(Object.fromEntries(formData.entries()));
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
  modal.close();
  btnAgregar.focus();
  form.reset();
});

cargarTareas();
btnAgregar.focus();
