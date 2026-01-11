const URL_API_TAREAS = "/api/tasks/";

const modal = document.querySelector("#modal");
const btnAgregar = document.querySelector("#agregar-tarea");
const btnCerrar = document.querySelector("#cerrar-modal");
const form = document.querySelector("#formulario-de-tarea");
const inputTitulo = document.querySelector("#titulo-de-tarea");

const mostrarAviso = ({ contenido, esError } = avisoData) => {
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

btnAgregar.addEventListener('click', () => {
  modal.showModal();
  inputTitulo.focus();
});
btnCerrar.addEventListener('click', () => modal.close());
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  // console.log(Object.fromEntries(formData.entries()));
  const response = await fetch(URL_API_TAREAS, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      titulo: formData.get('titulo-de-tarea'),
      descripcion: formData.get('descripcion-de-tarea'),
      esCompletada: false
    })
  });
  console.log(await response.json());

});

btnAgregar.focus();
