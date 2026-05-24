import './style.css'

// --- CONFIGURACIÓN INICIAL ---
const API_URL = 'http://localhost:3000/tasks';
const todoForm = document.getElementById('TodoForm');
const inputTask = document.getElementById('InputTask');
const tasksContainer = document.getElementById('TasksList');
let currentFilter = 'Todas';

/*
 * 1. RENDERIZAR TAREAS 
 * Lee los datos del JSON Server, le pone los filtros y genera el HTML.
 */
async function renderTasks() {
    const response = await fetch(API_URL);
    let tasks = await response.json();

    // Filtra el array según el botón del menú seleccionado
    if (currentFilter === 'Pendientes') tasks = tasks.filter(t => !t.completed);
    if (currentFilter === 'Completadas') tasks = tasks.filter(t => t.completed);

    tasksContainer.innerHTML = '';
    tasks.forEach(task => {
        tasksContainer.innerHTML += `
          <div class="flex items-center gap-3 bg-white/40 p-3 rounded-2xl group">
            <input type="checkbox" 
                   ${task.completed ? 'checked' : ''} 
                   onclick="toggleTask('${task.id}', ${task.completed})"
                   class="w-5 h-5 rounded-full cursor-pointer accent-rose-500">
            <span class="flex-1 text-rose-900 font-medium text-sm transition-all duration-300 ${task.completed ? 'line-through opacity-50' : ''}">
                ${task.title}
            </span>
            <button onclick="deleteTask('${task.id}')" class="text-rose-400 hover:text-rose-700 font-bold px-2 cursor-pointer">X</button>
          </div>
        `;
    });
}

/** 
 * 2. AÑADIR TAREA (POST) 
 * Captura el submit del formulario y guarda la tarea en el json.
 */
todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = inputTask.value.trim();
    if (!title) return;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, completed: false })
    });

    inputTask.value = ''; // Limpia el input
    renderTasks();        // Actualiza la lista visualmente
});

/** 
 * 3. ELIMINAR TAREA (DELETE) 
 * Borra la tarea del JSON Server usando su ID.
 */
window.deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    renderTasks(); 
};

/** 
 * 4. ACTUALIZAR ESTADO (PATCH) 
 * Cambia el valor de "completed" de true a false o al reves.
 */
window.toggleTask = async (id, currentStatus) => {
    await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !currentStatus })
    });
    renderTasks(); // Redibuja para aplicar el estilo tachado o filtrar
};

/** 
 * 5. MENÚ DE FILTROS 
 * Configura los eventos de clic para los botones de navegación.
 */
const filters = {
    'todos-btn': 'Todas',
    'pendientes-btn': 'Pendientes',
    'completadas-btn': 'Completadas'
};

Object.keys(filters).forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
        btn.addEventListener('click', () => {
            currentFilter = filters[id];
            renderTasks();
        });
    }
});

// Carga las tareas por primera vez al abrir la página
renderTasks();