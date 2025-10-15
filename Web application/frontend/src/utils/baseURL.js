export const getBaseUrl = () =>{
    // Si on accède via nginx (port 80), utiliser le chemin relatif
    // Sinon utiliser localhost:5000 pour le développement direct
    return window.location.port === '80' || window.location.port === '' 
        ? ""  // Chemin relatif, nginx fera le proxy
        : "http://localhost:5000";
}