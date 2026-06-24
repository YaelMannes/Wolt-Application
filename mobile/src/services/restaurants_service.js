import api_request from "./api";

export function get_restaurants() {
    return api_request("/restaurants");
}

export function get_restaurant(id) {
    return api_request(`/restaurants/${id}`);
}
