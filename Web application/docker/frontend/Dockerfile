# Multi-stage build pour Frontend avec Assets optimisés
FROM node:18-alpine AS builder

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de configuration
COPY ../frontend/package*.json ./

# Installer les dépendances (y compris dev dependencies pour le build)
RUN npm ci

# Copier tout le code source (y compris les assets)
COPY ../frontend .

# Build de l'application (Vite va optimiser et inclure les assets)
RUN npm run build

# Stage de production avec Nginx
FROM nginx:alpine

# Copier les fichiers buildés vers Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copier les assets directement (au cas où certains ne seraient pas dans le build)
COPY --from=builder /app/src/assets /usr/share/nginx/html/assets

# Copier la configuration Nginx
COPY ./nginx/nginx.conf /etc/nginx/nginx.conf

# Créer un utilisateur non-root pour la sécurité
RUN addgroup -g 1001 -S nginx && \
    adduser -S nginx -u 1001

# Exposer le port
EXPOSE 80

# Démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]