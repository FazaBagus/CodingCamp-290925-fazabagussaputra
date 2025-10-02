// Ambil elemen
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const todoList = document.getElementById("todo-list");
const filterOption = document.getElementById("filter-todo");

// Event Listener
todoForm.addEventListener("submit", addTodo);
todoList.addEventListener("click", handleItem);
filterOption.addEventListener("change", filterTodo);

// Fungsi Tambah To-Do
function addTodo(e) {
    e.preventDefault();

    const todoText = todoInput.value.trim();
    const todoDueDate = todoDate.value;

    // Validasi input
    if (todoText === "" || todoDueDate === "") {
        alert("Harap isi kegiatan dan tanggal!");
        return;
    }

    // Buat elemen <li>
    const todoItem = document.createElement("li");
    todoItem.classList.add("todo-item");

    // Tambahkan isi teks
    const todoContent = document.createElement("div");
    todoContent.classList.add("todo-text");
    todoContent.innerHTML = `
        <span>${todoText}</span>
        <span>${todoDueDate}</span>
    `;

    // Tombol aksi
    const buttonGroup = document.createElement("div");
    buttonGroup.classList.add("todo-buttons");

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Selesai";
    completeBtn.classList.add("complete-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Hapus";
    deleteBtn.classList.add("delete-btn");

    buttonGroup.appendChild(completeBtn);
    buttonGroup.appendChild(deleteBtn);

    todoItem.appendChild(todoContent);
    todoItem.appendChild(buttonGroup);
    todoList.appendChild(todoItem);

    // Reset form
    todoInput.value = "";
    todoDate.value = "";
}

// Fungsi Hapus & Selesai
function handleItem(e) {
    const target = e.target;

    // Hapus Todo
    if (target.classList.contains("delete-btn")) {
        target.parentElement.parentElement.remove();
    }

    // Tandai Selesai
    if (target.classList.contains("complete-btn")) {
        const todoItem = target.parentElement.parentElement;
        todoItem.classList.toggle("completed");
    }
}

// Fungsi Filter
function filterTodo() {
    const todos = todoList.childNodes;
    todos.forEach((todo) => {
        if (todo.nodeType === 1) {
            switch (filterOption.value) {
                case "all":
                    todo.style.display = "flex";
                    break;
                case "completed":
                    if (todo.classList.contains("completed")) {
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
                case "uncompleted":
                    if (!todo.classList.contains("completed")) {
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
            }
        }
    });
}
