const URL_API_TAREAS = "/api/tasks/";

const modal = document.querySelector("#modal");
const btnAgregar = document.querySelector("#agregar-tarea");
const btnCerrar = document.querySelector("#cerrar-modal");
const form = document.querySelector("#formulario-de-tarea");
const inputTitulo = document.querySelector("#titulo-de-tarea");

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

const cargarTareas = async () => {
  const tareas = await solicitudAjax(URL_API_TAREAS);
  if (!tareas)
    return;
  console.log(tareas);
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
  modal.close();
  btnAgregar.focus();
  form.reset();
});

btnAgregar.focus();
