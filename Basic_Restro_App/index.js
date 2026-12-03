const menuList = document.getElementById("menuList");

let storedItem = JSON.parse(localStorage.getItem("foodItem")) || [];

let editId = undefined;

function addItem() {
  const nameInput = document.getElementById("name").value;
  const priceInput = document.getElementById("price").value;
  const id = Date.now().toString();

  if (nameInput && priceInput) {

    if (!editId) {
      storedItem.push({
        id: id,
        name: nameInput,
        price: parseFloat(priceInput).toFixed(2),
      });
    }
    else {
      storedItem.map((item) => {
        if (item.id == editId) {
          item.name = nameInput;
          item.price = priceInput;
          return item;
        }
      });
    }

    localStorage.setItem("foodItem", JSON.stringify(storedItem));
    loadMenu();
    clearData();
  }
}

function loadMenu() {
  menuList.innerHTML = "";

  storedItem.forEach((item) => {
    createMenuItem(item.id, item.name, item.price);
  });
}

function createMenuItem(id, name, price) {
  const listItem = document.createElement("li");
  listItem.setAttribute("data-id", id);

  const deleteButton = document.createElement("button");
  deleteButton.onclick = () => RemoveItem(id);
  deleteButton.textContent = "Delete";

  const editButton = document.createElement("button");
  editButton.onclick = () => EditItem(id);
  editButton.textContent = "Edit";

  listItem.textContent = `${name}: $${parseFloat(price).toFixed(2)} `;
  listItem.appendChild(deleteButton);
  listItem.appendChild(editButton);

  menuList.appendChild(listItem);
}

function RemoveItem(id) {
  storedItem = storedItem.filter((item) => item.id !== id);

  localStorage.setItem("foodItem", JSON.stringify(storedItem));

  loadMenu();
}

function EditItem(id) {
  editId = id;
  const filteredItem = storedItem.find((item) => item.id === id);

  document.getElementById("name").value = filteredItem.name;
  document.getElementById("price").value = filteredItem.price;
  document.getElementById("addItem").textContent = "Update Item";
}

function clearData() {
  editId = undefined;
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("addItem").textContent = "Add Item";
}

// Load saved items when the page opens
loadMenu();
