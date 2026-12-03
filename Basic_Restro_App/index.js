
const menuList = document.getElementById("menuList");

let storedItem = JSON.parse(localStorage.getItem("foodItem")) || [];

function addItem() {
  const nameInput = document.getElementById("name").value;
  const priceInput = document.getElementById("price").value;
  const id = Date.now().toString();

  if (nameInput && priceInput) {
    storedItem.push({
      id: id,
      name: nameInput,
      price: parseFloat(priceInput).toFixed(2),
    });

    localStorage.setItem("foodItem", JSON.stringify(storedItem));

    createMenuItem(id, nameInput, priceInput);

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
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

  listItem.textContent = `${name}: $${parseFloat(price).toFixed(2)} `;
  listItem.appendChild(deleteButton);

  menuList.appendChild(listItem);
}

function RemoveItem(id) {
  storedItem = storedItem.filter((item) => item.id !== id);

  localStorage.setItem("foodItem", JSON.stringify(storedItem));

  loadMenu();
}

// Load saved items when the page opens
loadMenu();
