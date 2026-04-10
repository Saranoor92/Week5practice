const button = document.getElementById("colorBtn");

button.addEventListener("click", function() {
    document.body.style.backgroundColor = "lightblue";
});

const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide Password";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show Password";
    }
});

const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const itemList = document.getElementById("itemList");

addBtn.addEventListener("click", function() {
    const newItemText = input.value.trim();

    if (newItemText !== "") {
        const li = document.createElement("li");
        li.textContent = newItemText;

        li.addEventListener("click", function() {
            li.style.textDecoration = "line-through";
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", function(event) {
            event.stopPropagation();
            li.remove();
        });

        li.appendChild(deleteBtn);
        itemList.appendChild(li);
        input.value = "";
    }
});

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});