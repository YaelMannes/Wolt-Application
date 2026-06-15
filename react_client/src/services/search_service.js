import api_request from "./api";

// Searches restaurants and products.
async function search_items(query) {
    return api_request(`/search/${encodeURIComponent(query)}`);
}

export { search_items };
