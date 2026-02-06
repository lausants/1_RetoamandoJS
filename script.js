// ================================
// BUSCANDO ELEMENTOS DO DOM
// ================================

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('tasklist');

// ================================
// ARRAY DE TAREFAS
// ================================

// Agora cada tarefa é um OBJETO
let tasks = [];

// ================================
// LOCAL STORAGE
// ================================

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');

    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

loadTasks();

// ================================
// ADICIONAR TAREFA
// ================================

addTaskBtn.addEventListener('click', () => {

    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    // Nova tarefa com estado "concluída"
    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    taskInput.value = '';
    renderTasks();
});

// ================================
// RENDERIZAR TAREFAS
// ================================

function renderTasks() {

    taskList.innerHTML = '';

    tasks.forEach((task, index) => {

        const li = document.createElement('li');

        // Texto da tarefa
        const span = document.createElement('span');
        span.textContent = task.text;

        // Se estiver concluída → riscar texto
        if (task.completed) {
            span.classList.add('completed');
        }

        li.appendChild(span);

        // BOTÃO CONCLUIR
        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Concluir';

        completeBtn.addEventListener('click', () => {
            toggleComplete(index);
        });

        // BOTÃO EXCLUIR
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';

        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        });

        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// ================================
// CONCLUIR TAREFA
// ================================

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// ================================
// REMOVER TAREFA
// ================================

function removeTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

renderTasks();
