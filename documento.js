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