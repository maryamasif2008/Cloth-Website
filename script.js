let currentProduct = {};

function openModal(title, description, price) {
  currentProduct = { title, price };
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDescription").innerText = description;
  document.getElementById("modalPrice").innerText = `$${price.toFixed(2)}`;
  document.getElementById("productModal").style.display = "block";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

function addToCart() {
  alert(`${currentProduct.title} added to cart at $${currentProduct.price.toFixed(2)}`);
  closeModal();
}

function toggleFaq(item) {
  item.classList.toggle("active");
}
