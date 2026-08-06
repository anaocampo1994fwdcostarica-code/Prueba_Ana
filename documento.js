// Array para guardar las tareas
// El array 'tareas' es la fuente de verdad de la aplicación
let tareas = [];
let filtroActual = 'todas';

// Capturar elementos del DOM
const formulario = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');

// Función para agregar una nueva tarea al array
function agregarTarea(texto) {
    if (!texto.trim()) { alert('Por favor, escribe una tarea válida.'); return; }
    tareas.push({ id: Date.now(), texto: texto, completada: false });
}

// Función para cambiar el estado de la tarea
function marcarCompletada(id) {
    tareas = tareas.map(tarea => {
        if (tarea.id === id) { return { ...tarea, completada: !tarea.completada }; }
        return tarea;
    });
    renderizarTareas(); 
}

// Función para borrar una tarea
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    renderizarTareas();
}

// Función para dibujar las tareas en el HTML (con filtro)
function renderizarTareas() {
    listaTareas.innerHTML = ''; 
    
    let tareasFiltradas = tareas;
    if (filtroActual === 'pendientes') { tareasFiltradas = tareas.filter(tarea => !tarea.completada); }
    else if (filtroActual === 'completadas') { tareasFiltradas = tareas.filter(tarea => tarea.completada); }

    tareasFiltradas.forEach(tarea => {
        const li = document.createElement('li');
        const spanTexto = document.createElement('span');
        spanTexto.textContent = tarea.texto;
        if (tarea.completada) { spanTexto.classList.add('tachado'); }
        li.appendChild(spanTexto);

        const btnCompletar = document.createElement('button');
        btnCompletar.textContent = 'Completar';
        btnCompletar.className = 'btn-completar';
        btnCompletar.onclick = () => marcarCompletada(tarea.id); 
        li.appendChild(btnCompletar);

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

// Evento para los botones de filtro
const botonesFiltro = document.querySelectorAll('.btn-filtro');
botonesFiltro.forEach(boton => {
    boton.addEventListener('click', function() {
        botonesFiltro.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filtroActual = this.getAttribute('data-filtro');
        renderizarTareas();
    });
});

console.log("Aplicación To-Do cargada correctamente");