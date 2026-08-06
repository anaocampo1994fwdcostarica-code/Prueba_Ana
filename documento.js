// Array para guardar las tareas
let tareas = [];

// Capturar elementos del DOM
const formulario = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');
// Función para agregar una nueva tarea al array
function agregarTarea(texto) {
    const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        completada: false
    };
    tareas.push(nuevaTarea);
}
// Función para agregar una nueva tarea al array
function agregarTarea(texto) {
    // Validación para no permitir tareas vacías o solo espacios
    if (!texto.trim()) {
        alert('Por favor, escribe una tarea válida.');
        return; // Corta la ejecución si está vacía
    }

    const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        completada: false
    };
    tareas.push(nuevaTarea);
}
// Función para dibujar las tareas en el HTML
function renderizarTareas() {
    listaTareas.innerHTML = ''; // Limpiar lista antes de redibujar

    tareas.forEach(tarea => {
        const li = document.createElement('li');
        li.textContent = tarea.texto;
        listaTareas.appendChild(li);
    });
}
// Evento submit del formulario
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evita que la página recargue
    
    const textoIngresado = inputTarea.value;
    agregarTarea(textoIngresado);
    renderizarTareas();
    
    inputTarea.value = ''; // Limpiar el input después de agregar
});