// 1. Grab references to the HTML elements we'll need to work with
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

// 2. Function that creates and adds a new task to the list
function addTask() {
  const text = taskInput.value.trim(); // remove extra spaces

  if (text === '') {
    alert('Please type a task first!');
    return; // stop here, don't add an empty task
  }

  // Create the <li> element for this task
  const li = document.createElement('li');

  // Create the checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed'); // strike-through styling
    updateCount();
  });

  // Create the text label
  const span = document.createElement('span');
  span.textContent = text;

  // Create the delete (✕) button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', () => {
    li.remove(); // removes this task from the page
    updateCount();
  });

  // Group checkbox + text together on the left side
  const leftSide = document.createElement('div');
  leftSide.className = 'task-left';
  leftSide.appendChild(checkbox);
  leftSide.appendChild(span);

  // Put it all together: li = [leftSide, deleteBtn]
  li.appendChild(leftSide);
  li.appendChild(deleteBtn);

  // Add the finished task to the list on the page
  taskList.appendChild(li);

  // Clear the input box and refocus it for the next task
  taskInput.value = '';
  taskInput.focus();

  updateCount();
}

// 3. Function that updates the "X tasks remaining" text
function updateCount() {
  const allTasks = taskList.querySelectorAll('li').length;
  const completedTasks = taskList.querySelectorAll('li.completed').length;
  const remaining = allTasks - completedTasks;
  taskCount.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
}

// 4. Event listeners: what triggers addTask()
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});
