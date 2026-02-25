const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list")
const filterOption = document.querySelector('.filter-todo');

document.addEventListener("DOMContentLoaded", getLocalTodos);
todoButton.addEventListener("click", addTodo);
todoList.addEventListener("click", deleteCheck);
filterOption.addEventListener("change", filterTodo);

function addTodo(event) {
    event.preventDefault();
    // if(!todoDiv.value.lenght)return;osaveLocalTods(todoInput.value);
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");
    const newTodo = document.createElement("li");
    newTodo.classList.add("todo-item");
    newTodo.innerHTML = todoInput.value;
    todoDiv.appendChild(newTodo);
    const completeButtton = document.createElement("button")
    completeButtton.innerHTML = '<i class="fas fa-check-circle"></i>';
    completeButtton.classList.add("complete-btn");
    todoDiv.appendChild(completeButtton);

    const trashButtton = document.createElement("button")
    trashButtton.innerHTML = '<i class="fas fa-trash-alt"></i>';
    trashButtton.classList.add("trash-btn");
    todoDiv.appendChild(trashButtton);

    todoList.appendChild(todoDiv);
    todoInput.value = "";
}

function deleteCheck(e) {
    const item = e.target;

    if (item.classList.contains("trash-btn")) {
        const todo = item.parentElement;
        todo.classList.add("slide");

        removeLocalTodos(todo);
        todo.addEventListener("transitionend", function () {
            todo.remove();
        });
    }

    if (item.classList.contains("complete-btn")) {
        const todo = item.parentElement;
        todo.classList.toggle("completed");
    }
}

function filterTodo(e) {
    const todos = todoList.childNodes;
    todos.forEach(function (todo) {
        switch (e.target.value) {
            case "all":
                todo.style.display = "flex";
                break;
            case "complete":
                if (todo.classList.contains("completed")) {
                    todo.style.display = "flex";
                } else {
                    todo.style.display = "none"
                }
                break;
            case "incomplete":
                if (!todo.classList.contains("completed")) {
                    todo.style.display = "flex";
                } else {
                    todo.style.display = "none"
                }
                break;
        }
    });
}

function saveLocalTods(todo) {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function getLocalTodos() {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"))
    }

    todos.forEach(function (todo) {
        const todoDiv = document.createElement("div")
        todoDiv.classList.add("todo")
        const newTodo = document.createElement("li")
        newTodo.innerText = todo
        newTodo.classList.add("todo-item")
        todoDiv.appendChild(newTodo)

        const completeButtton = document.createElement("button")
        completeButtton.innerHTML = '<i class="fas fa-check-circle"></i>';
        completeButtton.classList.add("complete-btn");
        todoDiv.appendChild(completeButtton);

        const trashButtton = document.createElement("button")
        trashButtton.innerHTML = '<i class="fas fa-trash-alt"></i>';
        trashButtton.classList.add("trash-btn");
        todoDiv.appendChild(trashButtton);

        todoList.appendChild(todoDiv);
    });
}

function removeLocalTodos(todo) {
    let todos;

    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }

    const todoText = todo.children[0].innerText;

    const index = todos.indexOf(todoText);
    if (index > -1) {
        todos.splice(index, 1);
    }

    localStorage.setItem("todos", JSON.stringify(todos));
}
