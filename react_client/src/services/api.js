const API_BASE_URL = "http://localhost:8080/api";

// Sends an API request to the Exercise 3 server.
async function api_request(path, options = {}) {
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers
    });

    if (!response.ok) {
        throw new Error("API request failed");
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

export default api_request;
