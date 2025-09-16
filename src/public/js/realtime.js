const socket = io();

// DOM Elements
const productsList = document.getElementById("productsList");
const productForm = document.getElementById("productForm");
const deleteForm = document.getElementById("deleteForm");

// Renderizar productos en la lista
socket.on("updateProducts", (products) => {
  productsList.innerHTML = "";
  products.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.id} - ${p.title} ($${p.price})`;
    productsList.appendChild(li);
  });
});

// Formulario agregar producto
productForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(productForm);
  const product = Object.fromEntries(formData.entries());
  product.price = Number(product.price);
  product.stock = Number(product.stock);
  socket.emit("newProduct", product);
  productForm.reset();
});

// Formulario eliminar producto
deleteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = Number(deleteForm.elements.id.value);
  socket.emit("deleteProduct", id);
  deleteForm.reset();
});
