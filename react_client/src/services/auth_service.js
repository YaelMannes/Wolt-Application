import api_request from "./api";

// Sends login request and stores the returned token.
async function login_user(username, password) {
    const data = await api_request("/tokens", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });

    // The server may return a real JWT token or the logged-in user's id.
    const token = data.token || data.id;

    // Save the authentication value in localStorage.
    if (token) {
        localStorage.setItem("token", token);
    }

    if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
}

// Sends registration request.
async function register_user(user_data) {
    // Send the new user details to the server through the shared API helper.
    return api_request("/users", {
        method: "POST",
        body: JSON.stringify(user_data)
    });
}


// Removes the saved authentication data.
function logout_user() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

// Returns the saved user details.
function get_user() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}

// Checks whether a token exists.
function is_logged_in() {
    return Boolean(localStorage.getItem("token"));
}

export {
    login_user,
    register_user,
    logout_user,
    get_user,
    is_logged_in
};
