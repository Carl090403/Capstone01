export const getBaseUrl = () => {
    // En production (HTTPS ou port 80/443), utiliser le chemin relatif
    // En développement, utiliser localhost:5000
    
    const isDevelopment = import.meta.env.DEV;
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    
    // Si on est en développement ET sur localhost, utiliser l'URL directe du backend
    if (isDevelopment && isLocalhost) {
        return "http://localhost:5000";
    }
    
    // En production ou via nginx, utiliser le chemin relatif (nginx proxy)
    return "";
}