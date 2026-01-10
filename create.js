import { API } from './api.js';

const form = document.querySelector('#createForm');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const payload = {
        title: document.querySelector('#title').value,
        description: document.querySelector('#description').value,
        price: Number(document.querySelector('#price').value),
        image: document.querySelector('#image').value,
        status: document.querySelector('#status').value
    };

    try {
        await API.createProduct(payload);
        alert('Товар успешно создан!');
        window.location.href = 'index.html'; // Редирект на главную
    } catch (err) {
        alert('Ошибка при создании');
    }
});