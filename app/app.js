const modal = document.querySelector("#modal");
const btnAgregar = document.querySelector("#agregar-tarea");
const btnCerrar = document.querySelector("#cerrar-modal");

btnAgregar.addEventListener('click', () => {
  modal.showModal();
});
btnCerrar.addEventListener('click', () => modal.close());

btnAgregar.focus();
