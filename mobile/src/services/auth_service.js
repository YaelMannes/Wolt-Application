import api_request from "./api";

export function register_user(user_data) {
    return api_request("/users", {
        method: "POST",
        body: JSON.stringify(user_data)
    });
}

export function login_user(username, password) {
    return api_request("/tokens", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });
}
