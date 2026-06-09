import api_request from "./api";

// Sends a new order to the server.
async function create_order(order_data) {
    return api_request("/orders", {
        method: "POST",
        body: JSON.stringify(order_data)
    });
}

// Fetches previous orders for the logged-in user.
async function get_orders() {
    return api_request("/orders");
}

export { create_order, get_orders };
