const API_URL = 'https://fakestoreapi.com/products';

const form = document.querySelector('.form');
const tableBody = document.getElementById('productsTable');
const message = document.getElementById('message');
const loadBtn = document.getElementById('loadBtn');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function clearTable() {
  tableBody.innerHTML = '';
}

function renderProduct(product) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${product.id}</td>
    <td>${product.title}</td>
    <td>${product.price}</td>
    <td>${product.status}</td>
    <td><img src="${product.image}" /></td>
    <td>
      <button onclick="deleteProduct('${product.id}')">Delete</button>
    </td>
  `;
  tableBody.appendChild(tr);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append('title', title.value);
  formData.append('description', description.value);
  formData.append('price', price.value);
  formData.append('image', image.files[0]);
  formData.append('status', 'active');

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      body: formData
    });

    if (!res.ok) throw new Error('Create error');

    showMessage('Product created successfully', 'success');
    form.reset();
    fetchProducts();
  } catch (err) {
    showMessage(err.message, 'error');
  }
});

async function fetchProducts() {
  clearTable();
  showMessage('Loading...', '');

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Load error');

    const data = await res.json();
    data.forEach(renderProduct);

    showMessage('Products loaded', 'success');
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function deleteProduct(id) {
  if (!confirm('Delete product?')) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!res.ok) throw new Error('Delete error');

    showMessage('Product deleted', 'success');
    fetchProducts();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

searchBtn.addEventListener('click', async () => {
  const id = searchInput.value.trim();
  if (!id) return;

  clearTable();
  showMessage('Searching...', '');

  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Product not found');

    const product = await res.json();
    renderProduct(product);

    showMessage('Product found', 'success');
  } catch (err) {
    showMessage(err.message, 'error');
  }
});

loadBtn.addEventListener('click', fetchProducts);
