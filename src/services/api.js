import axios from "axios"

// Configure VITE_API_BASE_URL in .env when the backend is available.
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
    timeout: 15000, // 15 seconds
    headers: {
        "Content-Type": "application/json",
    },
})