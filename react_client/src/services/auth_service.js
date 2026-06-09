import api_request from "./api";

// Sends login request and stores the returned token.
async function login_user(username, password) {
    // TODO: Match request body and response fields to your Exercise 3 server.
    const data = await api_request("/tokens", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });

    if (data.token) {
        localStorage.setItem("token", data.token);
    }

    return data;
}

// Sends registration request.
async function register_user(user_data) {
    // TODO: Match user_data fields to your Exercise 3 server.
    return api_request("/users", {
        method: "POST",
        body: JSON.stringify(user_data)
    });
}

// Removes the saved authentication token.
function logout_user() {
    localStorage.removeItem("token");
}

// Checks whether a token exists.
function is_logged_in() {
    return Boolean(localStorage.getItem("token"));
}

export { login_user, register_user, logout_user, is_logged_in };
