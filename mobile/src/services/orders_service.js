import api_request from "./api"; 

export async function create_order(order_data) { 
    return api_request("/orders", { method: "POST", body: JSON.stringify(order_data) }); 
} 

export async function get_orders() { 
    return api_request("/orders"); 
}