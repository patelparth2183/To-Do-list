const todoBtn = document.querySelector('#todo-submit-btn');
const todoInput = document.querySelector('#todo-input');
const todoList = document.querySelector('.todo-list')

todoBtn.addEventListener('click', addToDo);
todoBtn.addEventListener('click', removeValue);
function removeValue() {
    const todoInput = document.querySelector('#todo-input');
    todoInput.value = "";
}

function addToDo() {

    const item = document.createElement('div')
    item.classList.add("main-item")
    
    const todoText = document.createElement('p')
    todoText.classList.add('todo-text')
    todoText.innerHTML = todoInput.value;
    item.appendChild(todoText)

    if (todoInput.value == "") return;

    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = '<i class="-z-2 relative fa-regular fa-trash-can"></i>';
    removeBtn.classList.add('remove-btn')
    item.appendChild(removeBtn)

    todoList.appendChild(item);
}

todoList.addEventListener('click', removeItem);
function removeItem(e) {
    const item = e.target;
    if (item.classList[0] === "remove-btn") {
        const parent = item.parentElement;
        parent.remove();
    }
}