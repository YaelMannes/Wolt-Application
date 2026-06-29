import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = "http://192.168.101.233:8080/api";

async function api_request(path, options = {}) {
    const token = await AsyncStorage.getItem('token');

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (response.status === 401) {
        await AsyncStorage.removeItem('token');
        throw new Error("Unauthorized");
    }

    if (!response.ok) {
        throw new Error(data.error || "Request failed");
    }

    return data;
}

export default api_request;