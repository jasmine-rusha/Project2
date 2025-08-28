/* script.js - Plain JavaScript To-Do List with localStorage, filters, editing */

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('.filters button');
const countDisplay = document.getElementById('count');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

/* ---------- Helpers ---------- */
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  list.innerHTML = '';
  const filtered = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  filtered.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.id = `chk-${todo.id}`;

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = todo.text;
    label.className = 'todo-label' + (todo.completed ? ' completed' : '');

    const delBtn = document.createElement('button');
    delBtn.textContent = '✕';
    delBtn.className = 'delete';
    delBtn.setAttribute('aria-label', 'Delete task');

    li.append(checkbox, label, delBtn);
    list.appendChild(li);
  });

  updateCount();
}

function updateCount() {
  const remaining = todos.filter(t => !t.completed).length;
  countDisplay.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} left`;
}

/* ---------- Event Handlers ---------- */
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const todo = { id: Date.now(), text, completed: false };
  todos.push(todo);
  saveTodos();
  renderTodos();
  input.value = '';
});

list.addEventListener('click', e => {
  const id = e.target.closest('li')?.dataset.id;
  if (!id) return;

  if (e.target.matches('input[type="checkbox"]')) {
    const todo = todos.find(t => t.id == id);
    todo.completed = e.target.checked;
    saveTodos();
    renderTodos();
  }

  if (e.target.matches('button.delete')) {
    todos = todos.filter(t => t.id != id);
    saveTodos();
    renderTodos();
  }
});

/* Edit in place */
list.addEventListener('dblclick', e => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = li.dataset.id;
  const todo = todos.find(t => t.id == id);

  const inputEdit = document.createElement('input');
  inputEdit.type = 'text';
  inputEdit.value = todo.text;
  inputEdit.className = 'edit-input';
  li.innerHTML = '';
  li.appendChild(inputEdit);
  inputEdit.focus();

  inputEdit.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') {
      todo.text = inputEdit.value.trim() || todo.text;
      saveTodos();
      renderTodos();
    } else if (ev.key === 'Escape') {
      renderTodos();
    }
  });

  inputEdit.addEventListener('blur', () => renderTodos());
});

/* Filters */
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

/* ---------- Init ---------- */
renderTodos();
