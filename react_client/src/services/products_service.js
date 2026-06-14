import api_request from "./api";

// Fetches all products for a specific restaurant.
async function get_products_by_restaurant(restaurant_id) {
    return api_request(`/restaurants/${restaurant_id}/products`);
}

// Fetches a single product by its ID
async function get_product_by_id(restaurant_id, product_id) {
    return api_request(`/restaurants/${restaurant_id}/products/${product_id}`);
}

// Creates a menu item if supported by the server.
async function create_product(restaurant_id, product_data) {
    return api_request(`/restaurants/${restaurant_id}/products`, {
        method: "POST",
        body: JSON.stringify(product_data)
    });
}

// Updates a menu item if supported by the server.
async function update_product(restaurant_id, product_id, product_data) {
    return api_request(`/restaurants/${restaurant_id}/products/${product_id}`, {
        method: "PATCH",
        body: JSON.stringify(product_data)
    });
}

// Deletes a menu item if supported by the server.
async function delete_product(restaurant_id, product_id) {
    return api_request(`/restaurants/${restaurant_id}/products/${product_id}`, {
        method: "DELETE"
    });
}

export {
    get_products_by_restaurant,
    get_product_by_id,
    create_product,
    update_product,
    delete_product
};
