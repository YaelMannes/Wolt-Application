import api_request from "./api";

// Fetches all restaurants from the server.
async function get_restaurants() {
    return api_request("/restaurants");
}

// Fetches one restaurant by ID.
async function get_restaurant_by_id(restaurant_id) {
    return api_request(`/restaurants/${restaurant_id}`);
}

// Creates a restaurant if supported by the server.
async function create_restaurant(restaurant_data) {
    return api_request("/restaurants", {
        method: "POST",
        body: JSON.stringify(restaurant_data)
    });
}

// Updates a restaurant if supported by the server.
async function update_restaurant(restaurant_id, restaurant_data) {
    return api_request(`/restaurants/${restaurant_id}`, {
        method: "PATCH",
        body: JSON.stringify(restaurant_data)
    });
}

// Deletes a restaurant if supported by the server.
async function delete_restaurant(restaurant_id) {
    return api_request(`/restaurants/${restaurant_id}`, {
        method: "DELETE"
    });
}

export {
    get_restaurants,
    get_restaurant_by_id,
    create_restaurant,
    update_restaurant,
    delete_restaurant
};
