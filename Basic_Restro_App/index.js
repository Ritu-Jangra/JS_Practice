function addItem() {
    const nameInput = document.getElementById('name').value;
    const priceInput = document.getElementById('price').value;
    const menuList = document.getElementById('menuList');
    const storedItem = JSON.parse(localStorage.getItem("foodItem")) || [];

    if (nameInput && priceInput) {
        storedItem.push({ name: nameInput, price: parseFloat(priceInput).toFixed(2) });
        localStorage.setItem("foodItem", JSON.stringify(storedItem));
        const listItem = document.createElement('li');
        listItem.textContent = `${nameInput}: $${parseFloat(priceInput).toFixed(2)}`;
        menuList.appendChild(listItem);

        document.getElementById('name').value = '';
        document.getElementById('price').value = '';
    }
}

function loadMenu() {
    const menuList = document.getElementById('menuList');
    const storedItem = JSON.parse(localStorage.getItem("foodItem")) || [];
    storedItem.forEach(item => {
        const listItem = document.createElement('li');
        listItem.textContent = `${item.name}: $${item.price}`;
        menuList.appendChild(listItem);
    });
}

loadMenu();