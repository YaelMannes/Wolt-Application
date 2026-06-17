import api_request from "./api";

export function get_products(restaurant_id) {
    return api_request(`/restaurants/${restaurant_id}/products`);
}
