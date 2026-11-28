import axios from "axios";
import { API_URL } from "../constants/env";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error),
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isAuthRoute = error.config?.url?.includes("/api/auth");
        if (!error.response) {
            return Promise.reject(new Error("BACKEND_UNAVAILABLE"));
        }

        if (error.response?.status === 401 && !isAuthRoute) {
            localStorage.removeItem("token");
            window.location.href = "/";
        }
        return Promise.reject(error);
    },
);

export default api;
