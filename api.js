const BASE_URL = 'http://localhost:8000';

export const API = {
    async getProducts() {
        const res = await fetch(`${BASE_URL}/products`);
        if (!res.ok) throw new Error('Ошибка загрузки');
        return await res.json();
    },
    async getProduct(id) {
        const res = await fetch(`${BASE_URL}/products/${id}`);
        if (!res.ok) throw new Error('Товар не найден');
        return await res.json();
    },
    async createProduct(data) {
        const res = await fetch(`${BASE_URL}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    },
    async deleteProduct(id) {
        const res = await fetch(`${BASE_URL}/products/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Не удалось удалить');
        return true;
    },
    async updateProduct(id, data) {
        const res = await fetch(`${BASE_URL}/products/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    }
};