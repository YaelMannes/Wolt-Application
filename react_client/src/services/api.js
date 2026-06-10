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

// Read the response body as text first.
const text = await response.text();

// Convert to JSON only if the response body is not empty.
const data = text ? JSON.parse(text) : null;

if (!response.ok) {
    throw new Error(data?.error || "API request failed");
}

return data;
}

export default api_request;
