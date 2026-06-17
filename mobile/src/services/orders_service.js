import api_request from "./api";

export function create_order(order_data) {
    return api_request("/orders", {
        method: "POST",
        body: JSON.stringify(order_data)
    });
}

export function get_orders(user_id) {
    return api_request(`/orders?user_id=${user_id}`);
}
