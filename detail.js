const id = new URLSearchParams(location.search).get('id');
const view = document.getElementById('view');

function renderProductDetail(p) {
  view.innerHTML = `
    <img src="${p.image || 'https://via.placeholder.com/400'}" width="400"><br>
    <h2>${p.title}</h2>
    <p>${p.description}</p>
    <p>Цена: ${p.price} ₽</p>
    <span class="badge ${p.status}">${p.status}</span>

    <h3>Редактирование</h3>

    <input id="title" value="${p.title}"><br>
    <textarea id="description">${p.description}</textarea><br>
    <input id="price" type="number" value="${p.price}"><br>
    <input id="image" value="${p.image || ''}"><br>

    <select id="status">
      <option ${p.status==='active'?'selected':''}>active</option>
      <option ${p.status==='inactive'?'selected':''}>inactive</option>
      <option ${p.status==='sale'?'selected':''}>sale</option>
    </select><br><br>

    <button onclick="save()">Сохранить</button>

    <p id="msg"></p>
  `;
}

async function load() {
  try {
    const product = await getProduct(id);
    renderProductDetail(product);
  } catch (err) {
    view.innerHTML = '<p class="error">Ошибка загрузки товара</p>';
  }
}

async function save() {
  const msg = document.getElementById('msg');

  const payload = {
    title: document.getElementById('title').value.trim(),
    description: document.getElementById('description').value.trim(),
    price: Number(document.getElementById('price').value),
    image: document.getElementById('image').value.trim(),
    status: document.getElementById('status').value,
  };

  if (payload.title.length < 3) return msg.textContent = 'Название минимум 3 символа';
  if (payload.description.length < 10) return msg.textContent = 'Описание минимум 10 символов';
  if (!(payload.price > 0)) return msg.textContent = 'Цена > 0';

  try {
    const updated = await updateProduct(id, payload);
    msg.textContent = 'Сохранено';
    renderProductDetail(updated);
  } catch (err) {
    msg.textContent = 'Ошибка сохранения';
  }
}

load();
