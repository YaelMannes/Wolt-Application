import api_request from "./api";

// Fetches all products for a specific restaurant.
export async function get_products_by_restaurant(restaurant_id) {
    return await api_request(`/restaurants/${restaurant_id}/products`);
}

// Fetches a single product by its ID
export async function get_product_by_id(restaurant_id, product_id) {
    return await api_request(`/restaurants/${restaurant_id}/products/${product_id}`);
}

// Creates a new menu item
export async function create_product(restaurant_id, product_data) {
    return await api_request(`/restaurants/${restaurant_id}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product_data)
    });
}

// Updates an existing menu item
export async function update_product(restaurant_id, product_id, product_data) {
    return await api_request(`/restaurants/${restaurant_id}/products/${product_id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product_data)
    });
}

// Deletes a menu item
export async function delete_product(restaurant_id, product_id) {
    return await api_request(`/restaurants/${restaurant_id}/products/${product_id}`, {
        method: "DELETE"
    });
}

// Toggle favorites products
// services/products_service.js
export async function toggle_favorite_product(userId, favoriteProducts) {
    return await api_request(`/users/${userId}/favorites`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ favoriteProducts })
    });
}