export const getBaseUrl = () => {
    // En développement, utiliser localhost:5000
    const isDevelopment = import.meta.env.DEV;
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    
    if (isDevelopment && isLocalhost) {
        return "http://localhost:8000";
    }
    
    // En production, utiliser la variable d'environnement VITE_API_BASE_URL
    return import.meta.env.VITE_API_BASE_URL || "https://chasecart-backend.onrender.com";
}