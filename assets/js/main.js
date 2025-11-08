// Escuchamos cualquier clic en el documento
document.addEventListener('click', (e) => {

  // Buscamos si el elemento clicado (o su padre) tiene el atributo "data-toggle"
  const boton = e.target.closest('[data-toggle]');
  if (!boton) return; // Si no lo tiene, salimos y no hacemos nada

  // Evitamos que el navegador siga el enlace o recargue la página
  e.preventDefault();

  // Obtenemos el ID del elemento que queremos mostrar/ocultar
  const objetivoId = boton.getAttribute('data-toggle');
  const objetivo = document.getElementById(objetivoId);

  // Si existe un elemento con ese ID, le alternamos la clase "hidden"
  // (si la tiene, la quita; si no la tiene, la añade)
  if (objetivo) {
    objetivo.classList.toggle('hidden');
  }
});
