let todos = [];
let currentView = "all";


fetch("https://jsonplaceholder.typicode.com/todos")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        todos = data;
        displayTodos(todos);
    });

function displayTodos(list) {
    let table = document.getElementById("todoTable");
    table.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        let todo = list[i];

        let row = document.createElement("tr");

        if (todo.completed === true) {
            row.className = "completed";
        } else {
            row.className = "uncompleted";
        }

        let idCell = document.createElement("td");
        idCell.innerText = todo.id;

        let titleCell = document.createElement("td");
        titleCell.innerText = todo.title;

        let statusCell = document.createElement("td");
        statusCell.innerText = todo.completed ? "Completed" : "Not Completed";

        let buttonCell = document.createElement("td");
        let btn = document.createElement("button");
        btn.innerText = "Change";
        btn.onclick = function () {
            todo.completed = !todo.completed;
            applyCurrentView();
        };

        buttonCell.appendChild(btn);

        row.appendChild(idCell);
        row.appendChild(titleCell);
        row.appendChild(statusCell);
        row.appendChild(buttonCell);

        table.appendChild(row);
    }
}

function showCompleted() {
    currentView = "completed";
    let filtered = todos.filter(function (todo) {
        return todo.completed === true;
    });
    displayTodos(filtered);
}

function showUncompleted() {
    currentView = "uncompleted";
    let filtered = todos.filter(function (todo) {
        return todo.completed === false;
    });
    displayTodos(filtered);
}

function showAll() {
    currentView = "all";
    displayTodos(todos);
}

function applyCurrentView() {
    if (currentView === "completed") {
        showCompleted();
    } else if (currentView === "uncompleted") {
        showUncompleted();
    } else {
        showAll();
    }
}