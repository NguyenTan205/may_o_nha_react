const API_BASE = "http://localhost:3001";

export async function fetchProducts() {
    const res = await fetch(`${API_BASE}/products`);
    return res.json();
}

export async function fetchCategories() {
    const res = await fetch(`${API_BASE}/categories`);
    return res.json();
}

export async function fetchProduct(id) {
    const res = await fetch(`${API_BASE}/products/${id}`);
    return res.json();
}

export async function updateProduct(id, data) {
    const res = await fetch(`${API_BASE}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
}
