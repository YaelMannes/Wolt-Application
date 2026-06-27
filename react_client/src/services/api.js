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

    if (response.status === 401) {
        localStorage.removeItem("token");
        throw new Error("Unauthorized - Please login again");
    }

    // Read response as text first.
    const text = await response.text();

    let data = null;

    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        console.error("Server returned non-JSON response:", text);
        throw new Error("Server error. Please try again.");
    }

    if (!response.ok) {
        throw new Error(data?.error || "API request failed");
    }

    return data;
}

export default api_request;
