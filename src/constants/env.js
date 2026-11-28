// Dirección del servidor. En producción se define VITE_API_URL en el archivo .env del frontend.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";