import { API } from './api.js';

const container = document.querySelector('#productsList'); 
const searchInput = document.querySelector('#search');
const statusFilter = document.querySelector('#statusFilter');
const sortPrice = document.querySelector('#sortPrice');

let allProducts = [];

async function init() {
    try {
        allProducts = await API.getProducts();
        renderProducts(allProducts);
    } catch (err) {
        console.error(err);
        const statusMsg = document.querySelector('#status-message');
        if(statusMsg) statusMsg.innerHTML = `<p class="error-msg">Ошибка сети или сервера</p>`;
    }
}

function renderProducts(list) {
    if (!container) return; 
    
    container.innerHTML = list.map(prod => `
        <div class="card" id="prod-${prod.id}">
            <img src="${prod.image || 'https://via.placeholder.com/150'}" alt="${prod.title}">
            <h3>${prod.title}</h3>
            <p class="price">Цена: ${prod.price} $</p>
            <span class="badge ${prod.status}">${prod.status}</span>
            <div class="btns">
                <a href="detail.html?id=${prod.id}" class="btn-detail">Подробнее</a>
                <button class="btn-delete" data-id="${prod.id}">Удалить</button>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => handleDelete(btn.dataset.id));
    });
}

async function handleDelete(id) {
    if (confirm("Удалить товар?")) {
        try {
            await API.deleteProduct(id);
            allProducts = allProducts.filter(p => p.id !== id);
            renderProducts(allProducts);
        } catch (err) {
            alert("Ошибка при удалении");
        }
    }
}

function applyFilters() {
    let filtered = allProducts.filter(p => 
        p.title.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    if (statusFilter.value !== 'all') {
        filtered = filtered.filter(p => p.status === statusFilter.value);
    }

    if (sortPrice.value === 'asc') filtered.sort((a, b) => a.price - b.price);
    if (sortPrice.value === 'desc') filtered.sort((a, b) => b.price - a.price);

    renderProducts(filtered);
}

if(searchInput) searchInput.addEventListener('input', applyFilters);
if(statusFilter) statusFilter.addEventListener('change', applyFilters);
if(sortPrice) sortPrice.addEventListener('change', applyFilters);

init();