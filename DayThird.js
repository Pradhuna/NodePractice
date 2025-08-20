// Select elements from the DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  // Create list item for the new task
  const li = document.createElement('li');

  // Set text content
  li.textContent = taskText;

  // Create remove (delete) button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.classList.add('remove-btn');

  // Append Remove button to the list item
  li.appendChild(removeBtn);

  // Append the new task to the list
  taskList.appendChild(li);

  // Clear input field
  taskInput.value = '';

  // Event to mark task as completed on clicking the list item text
  li.addEventListener('click', function(event) {
    // Prevent triggering if Remove button is clicked
    if (event.target === removeBtn) return;
    li.classList.toggle('completed');
  });

  // Event to remove task from list on clicking Remove button
  removeBtn.addEventListener('click', function() {
    taskList.removeChild(li);
  });
}

// Add event listener for Add Task button
addTaskBtn.addEventListener('click', addTask);

// Optional: allow adding task by pressing Enter key
taskInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addTask();
  }
});
