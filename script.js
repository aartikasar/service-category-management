const API = "http://localhost:3000/categories";
let allData = [];

// Toast
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.innerText = msg;
    toast.className = "show";

    setTimeout(() => {
        toast.className = "";
    }, 2000);
}

// Loader
function toggleLoader(show) {
    document.getElementById("loader").style.display = show ? "block" : "none";
}

// ADD
function addCategory() {
    const name = document.getElementById("name").value;
    const type = document.getElementById("type").value;

    if (!name) {
        showToast("⚠️ Enter category name");
        return;
    }

    toggleLoader(true);

    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type })
    })
    .then(res => res.json())
    .then(data => {
        showToast(data.message);
        document.getElementById("name").value = "";
        getCategories();
    });
}

// GET
function getCategories() {
    toggleLoader(true);

    fetch(API)
    .then(res => res.json())
    .then(data => {
        allData = data;
        displayData(data);
        toggleLoader(false);
    });
}

// DISPLAY
function displayData(data) {
    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(cat => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <h3>${cat.name}</h3>
            <p>Type: ${cat.type}</p>

            <div class="card-buttons">
                <button class="edit-btn" onclick="editCategory(${cat.id}, '${cat.name}', '${cat.type}')">Edit</button>
                <button class="delete-btn" onclick="deleteCategory(${cat.id})">Delete</button>
            </div>
        `;

        list.appendChild(div);
    });
}

// DELETE
function deleteCategory(id) {
    if (!confirm("Are you sure you want to delete?")) return;

    fetch(`${API}/${id}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
        showToast(data.message);
        getCategories();
    });
}

// EDIT
function editCategory(id, oldName, oldType) {
    const name = prompt("Enter new name", oldName);
    const type = prompt("Enter type", oldType);

    if (!name || !type) return;

    fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type })
    })
    .then(res => res.json())
    .then(data => {
        showToast(data.message);
        getCategories();
    });
}

// SEARCH
function filterCategories() {
    const value = document.getElementById("search").value.toLowerCase();

    const filtered = allData.filter(cat =>
        cat.name.toLowerCase().includes(value) ||
        cat.type.toLowerCase().includes(value)
    );

    displayData(filtered);
}

// LOAD
getCategories();