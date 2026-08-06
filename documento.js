// Array para guardar las tareas
let tareas = [];

// Capturar elementos del DOM
const formulario = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');

// Función para agregar una nueva tarea al array
function agregarTarea(texto) {
    if (!texto.trim()) {
        alert('Por favor, escribe una tarea válida.');
        return;
    }
    // Función para cambiar el estado de la tarea
function marcarCompletada(id) {
    tareas = tareas.map(tarea => {
        if (tarea.id === id) {
            return { ...tarea, completada: !tarea.completada }; // Invierte true a false o viceversa
        }
        return tarea;
    });
    renderizarTareas(        // Texto de la tarea
        const spanTexto = document.createElement('span');
        spanTexto.textContent = tarea.texto;
        
        // Si está completada, agregar clase para tacharla
        if (tarea.completada) {
            spanTexto.classList.add('tachado');
        }); // Re-dibujar la pantalla
}
    tareas.push({
        id: Date.now(),
        texto: texto,
        completada: false
    });
}

// Función para dibujar las tareas en el HTML
function renderizarTareas(        // Texto de la tarea
        const spanTexto = document.createElement('span');
        spanTexto.textContent = tarea.texto;
        
        // Si está completada, agregar clase para tacharla
        if (tarea.completada) {
            spanTexto.classList.add('tachado');
        }) {
    listaTareas.innerHTML = ''; // Limpiar lista
    tareas.forEach(tarea => {
        const li = document.createElement('li');
        
        // Texto de la tarea
        const spanTexto = document.createElement('span');
        spanTexto.textContent = tarea.texto;
        li.appendChild(spanTexto);
        // Botón Completar
        const btnCompletar = document.createElement('button');
        btnCompletar.textContent = 'Completar';
        btnCompletar.className = 'btn-completar';
        btnCompletar.onclick = () => marcarCompletada(tarea.id); 
        li.appendChild(btnCompletar);

        // Botón Eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'btn-eliminar';
        btnEliminar.onclick = () => eliminarTarea(tarea.id); 
        li.appendChild(btnEliminar);

        listaTareas.appendChild(li);
    });
}
    

// Evento submit del formulario
formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    agregarTarea(inputTarea.value);
    renderizarTareas();
    inputTarea.value = '';
});
// Función para borrar una tarea
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    renderizarTareas();
}