const API_BASE_URL = "http://localhost:8080/api";

// Sends login request and stores the returned token.
async function login_user(username, password) {
    const response = await fetch(`${API_BASE_URL}/tokens`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
        throw new Error("Invalid username or password");
    }

    const data = await response.json();

    if (data.token) {
        localStorage.setItem("token", data.token);
    }

    if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
}

// Sends registration request.
async function register_user(user_data) {
    const response = await fetch(`${API_BASE_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user_data)
    });

    if (!response.ok) {
        throw new Error("Registration failed");
    }

    return response.json();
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
