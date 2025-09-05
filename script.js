

document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.querySelector('.empty-image');
    const todoContainer = document.querySelector('.todos-container');
    const progressBar = document.getElementById('progress');
    const progressNumbers = document.getElementById('numbers');


    const loadTasks = () => {
        try {
            const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks.forEach(task => {
                addTask(task.text, task.completed);
            });
            toggleEmptyState();
        } catch (error) {
            console.error('Error loading tasks:', error);
            localStorage.removeItem('tasks'); 
        }
    };

    const saveTasks = () => {
        try {
            const tasks = Array.from(taskList.children).map(li => ({
                text: li.querySelector('span').textContent,
                completed: li.querySelector('.checkbox').checked
            }));
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
        }
    };

    const toggleEmptyState = () => {
        emptyImage.style.display = taskList.children.length === 0 ? 'block' : 'none';
        todoContainer.style.width = taskList.children.length > 0 ? '100%' : '50%';
    };

    const updateProgress = (checkCompletion = true) => {
        if (!progressBar || !progressNumbers) return;
        
        const totalTasks = taskList.children.length;
        const completedTasks = taskList.querySelectorAll('.checkbox:checked').length;

        progressBar.style.width = totalTasks ? `${(completedTasks / totalTasks) * 100}%` : '0%';
        progressNumbers.textContent = `${completedTasks} / ${totalTasks}`;

        if(checkCompletion && totalTasks > 0 && completedTasks ===totalTasks){
            confetti();
        }
    };

    const addTask = (text = '', completed = false, checkCompletion = true) => {
        const taskText = text || taskInput.value.trim();
        if (!taskText) {
            return;
        }

        const li = document.createElement('li');
        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${completed ? 'checked' : ''}>
            <span>${taskText}</span>
            <div class="task-buttons">
                <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
                <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;

            const checkbox = li.querySelector('.checkbox');
            const editBtn = li.querySelector('.edit-btn');

            if (completed) {
                li.classList.add('completed');
                checkbox.checked = true;
                editBtn.style.opacity = '0.5';
                editBtn.style.pointerEvents = 'none';
            }

            checkbox.addEventListener('change', () => {
                const isChecked = checkbox.checked;
                li.classList.toggle('completed', isChecked);
                editBtn.disabled = isChecked;
                editBtn.style.opacity = isChecked ? '0.5' : '1';
                editBtn.style.pointerEvents = isChecked ? 'none' : 'auto';
                updateProgress();
                saveTasks();
            });

            editBtn.addEventListener('click', () => {
                if (!checkbox.checked) {
                    const span = li.querySelector('span');
                    const currentText = span.textContent;
                    
                    // Create an input element
                    const input = document.createElement('input');
                    input.type = 'text';
                    input.value = currentText;
                    input.className = 'edit-input';
                    
                    // Replace span with input
                    span.replaceWith(input);
                    input.focus();

                    // Handle input blur and Enter key
                    const handleEdit = () => {
                        const newText = input.value.trim();
                        if (newText) {
                            const newSpan = document.createElement('span');
                            newSpan.textContent = newText;
                            input.replaceWith(newSpan);
                            saveTasks();
                        } else {
                            input.replaceWith(span);
                        }
                    };

                    input.addEventListener('blur', handleEdit);
                    input.addEventListener('keypress', (e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleEdit();
                        }
                    });
                }
            });

            li.querySelector('.delete-btn').addEventListener('click', () => {
                li.remove();
                toggleEmptyState();
                updateProgress();
                saveTasks();
            });

            taskList.appendChild(li);
            taskInput.value = '';
            toggleEmptyState();
            updateProgress(checkCompletion);
            saveTasks();
        };

        
        addTaskBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addTask();
        });

        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addTask();
            }
        });

        
        loadTasks();
        
        
        updateProgress();
});

const Confetti = () => {
const count = 100;
const defaults = {origin: {y: 1}};
function fire (particleRatio, opts) {
Confetti(Object.assign({}, defaults, opts, {
particleCount: Math.floor(count * particleRatio),
}));
}
let y = 1;
const interval = setInterval(() => {
fire(0.2, {spread: 60, startVelocity: 30, scalar: 0.8, origin: {y} });
fire(0.1, {spread: 120, startVelocity: 55, scalar: 1.2 });
y -= 0.05;
if (y <= 0.3) clearInterval(interval);
}, 8);
};