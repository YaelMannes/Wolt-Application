import api_request from "./api";

export function search(query) {
    return api_request(`/search?q=${encodeURIComponent(query)}`);
}
