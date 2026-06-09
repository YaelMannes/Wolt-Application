import api_request from "./api";

// Searches restaurants and products.
async function search_items(query) {
    return api_request(`/search?query=${encodeURIComponent(query)}`);
}

export { search_items };
