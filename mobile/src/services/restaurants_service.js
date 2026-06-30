import api_request from "./api";

// Fetches all restaurants from the server.
export async function get_restaurants() {
    return api_request("/restaurants");
}

// Fetches one restaurant by ID.
export async function get_restaurant_by_id(restaurant_id) {
    return api_request(`/restaurants/${restaurant_id}`);
}

// Creates a restaurant if supported by the server.
export async function create_restaurant(restaurant_data) {
    return api_request("/restaurants", {
        method: "POST",
        body: JSON.stringify(restaurant_data),
        headers: {
            'Content-Type': 'application/json'
        }
    });
}

// Updates a restaurant if supported by the server.
export async function update_restaurant(restaurant_id, restaurant_data) {
    return api_request(`/restaurants/${restaurant_id}`, {
        method: "PATCH",
        body: JSON.stringify(restaurant_data),
        headers: {
            'Content-Type': 'application/json'
        }
    });
}

// Deletes a restaurant if supported by the server.
export async function delete_restaurant(restaurant_id) {
    return api_request(`/restaurants/${restaurant_id}`, {
        method: "DELETE"
    });
}

// Toggle favorites for restaurant
export async function toggle_favorite(userId, favorites) {
    return api_request(`/users/${userId}/favorites`, {
        method: "PATCH",
        body: JSON.stringify({ favoriteRestaurants: favorites }),
        headers: { 'Content-Type': 'application/json' }
    });
}
