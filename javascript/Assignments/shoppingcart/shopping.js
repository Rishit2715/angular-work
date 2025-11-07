let cart = [];

document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  const quantitySelect = document.getElementById("quantity");
  for (let i = 1; i <= 10; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    quantitySelect.appendChild(option);
  }
  document.getElementById("date").textContent ="Date: "+ new Date().toLocaleDateString();
});

async function loadProducts() {
  const res = await fetch("products.json");
  const products = await res.json();
  const select = document.getElementById("product");
  select.innerHTML = "";
  products.forEach(p => {
    const option = document.createElement("option");
    option.value = p.name;
    option.setAttribute("data-price", p.price);
    option.textContent = `${p.name} - ₹${p.price}`;
    select.appendChild(option);
  });
}

function addToCart() {
  const select = document.getElementById("product");
  const name = select.value;
  const price = parseInt(select.selectedOptions[0].getAttribute("data-price"));
  const qty = parseInt(document.getElementById("quantity").value);

  const existing = cart.find(item => item.name === name);
  if (existing) {
    if (existing.qty + qty > 10) {
      alert("You cannot add more than 10 items of the same product.");
      return;
    }
    existing.qty += qty;
  } else {
    cart.push({ name, price, qty });
  }

  renderCart();
}

function renderCart() {
const cartTable = document.getElementById("cartTable");
const tbody = cartTable.getElementsByTagName("tbody")[0];  tbody.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    const row = document.createElement("tr");

    const totalItem = item.price * item.qty;
    total += totalItem;

    row.innerHTML = `
      <td>${item.name}</td>
      <td>₹${item.price}</td>
      <td>${item.qty}</td>
      <td>₹${totalItem}</td>
      <td>
        <button id="edit" onclick="editItem(${index})">Edit</button>
        <button id="remove" onclick="removeItem(${index})">Remove</button>
      </td>
    `;

    tbody.appendChild(row);
  });

  document.getElementById("grandTotal").textContent = `₹${total}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

function editItem(index) {
  const newQty = prompt(`Enter new quantity for ${cart[index].name}:`, cart[index].qty);
  const quantityNumber = parseInt(newQty);

  if (isNaN(quantityNumber) || quantityNumber < 1 || quantityNumber > 10) {
    alert("Please enter a valid positive number.");
    return;
  }

  cart[index].qty = quantityNumber;
  renderCart();
}
