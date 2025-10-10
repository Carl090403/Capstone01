#!/usr/bin/env node

// Script de configuration initiale pour votre compte
const fs = require('fs');
const path = require('path');
const readline = require('readline');

class DockerSetup {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  async ask(question) {
    return new Promise((resolve) => {
      this.rl.question(question, resolve);
    });
  }

  async setupEnvironment() {
    console.log('🚀 Configuration Docker pour votre compte ChaseCart\n');

    // Vérifier si .env existe déjà
    const envPath = path.join(__dirname, '.env');
    if (fs.existsSync(envPath)) {
      const overwrite = await this.ask('Un fichier .env existe déjà. Le remplacer ? (y/N): ');
      if (overwrite.toLowerCase() !== 'y') {
        console.log('Configuration annulée.');
        this.rl.close();
        return;
      }
    }

    console.log('\n📋 Configuration Firebase:');
    
    // Lire la config Firebase existante
    const frontendFirebasePath = path.join(__dirname, '../frontend/src/firebase.js');
    let currentConfig = {};
    
    if (fs.existsSync(frontendFirebasePath)) {
      const firebaseContent = fs.readFileSync(frontendFirebasePath, 'utf8');
      
      // Extraire la configuration existante
      const apiKeyMatch = firebaseContent.match(/apiKey:\s*"([^"]+)"/);
      const authDomainMatch = firebaseContent.match(/authDomain:\s*"([^"]+)"/);
      const projectIdMatch = firebaseContent.match(/projectId:\s*"([^"]+)"/);
      const storageBucketMatch = firebaseContent.match(/storageBucket:\s*"([^"]+)"/);
      const messagingSenderIdMatch = firebaseContent.match(/messagingSenderId:\s*"([^"]+)"/);
      const appIdMatch = firebaseContent.match(/appId:\s*"([^"]+)"/);
      const measurementIdMatch = firebaseContent.match(/measurementId:\s*"([^"]+)"/);

      if (apiKeyMatch) currentConfig.apiKey = apiKeyMatch[1];
      if (authDomainMatch) currentConfig.authDomain = authDomainMatch[1];
      if (projectIdMatch) currentConfig.projectId = projectIdMatch[1];
      if (storageBucketMatch) currentConfig.storageBucket = storageBucketMatch[1];
      if (messagingSenderIdMatch) currentConfig.messagingSenderId = messagingSenderIdMatch[1];
      if (appIdMatch) currentConfig.appId = appIdMatch[1];
      if (measurementIdMatch) currentConfig.measurementId = measurementIdMatch[1];

      console.log('✅ Configuration Firebase détectée automatiquement');
    }

    // Demander confirmation ou modification
    const useExisting = await this.ask(`Utiliser la configuration Firebase détectée ? (Y/n): `);
    
    let config = {};
    if (useExisting.toLowerCase() !== 'n' && Object.keys(currentConfig).length > 0) {
      config = currentConfig;
      console.log('✅ Utilisation de la configuration existante');
    } else {
      console.log('\n📝 Veuillez entrer votre configuration Firebase:');
      config.projectId = await this.ask('Project ID: ');
      config.apiKey = await this.ask('API Key: ');
      config.authDomain = await this.ask('Auth Domain: ');
      config.storageBucket = await this.ask('Storage Bucket: ');
      config.messagingSenderId = await this.ask('Messaging Sender ID: ');
      config.appId = await this.ask('App ID: ');
      config.measurementId = await this.ask('Measurement ID (optionnel): ');
    }

    // Configuration des ports
    console.log('\n🔌 Configuration des ports:');
    const frontendPort = await this.ask(`Port Frontend (3000): `) || '3000';
    const backendPort = await this.ask(`Port Backend (5000): `) || '5000';
    const nginxPort = await this.ask(`Port Nginx (80): `) || '80';

    // Configuration Docker
    console.log('\n🐳 Configuration Docker:');
    const dockerRegistry = await this.ask('Registry Docker (optionnel): ') || '';
    const dockerTag = await this.ask('Tag Docker (latest): ') || 'latest';

    // Générer le fichier .env
    const envContent = this.generateEnvContent({
      ...config,
      frontendPort,
      backendPort,
      nginxPort,
      dockerRegistry,
      dockerTag
    });

    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ Fichier .env créé avec succès!');

    // Vérifier le service account
    const serviceAccountPath = path.join(__dirname, '../backend/src/serviceAccountKey.json');
    if (!fs.existsSync(serviceAccountPath)) {
      console.log('\n⚠️  ATTENTION: Le fichier serviceAccountKey.json est manquant!');
      console.log('📥 Téléchargez votre clé de service Firebase et placez-la dans:');
      console.log(`   ${serviceAccountPath}`);
    } else {
      console.log('\n✅ Service Account Firebase détecté');
    }

    console.log('\n🎉 Configuration terminée!');
    console.log('\n📋 Prochaines étapes:');
    console.log('1. Vérifiez le fichier .env généré');
    console.log('2. Assurez-vous que serviceAccountKey.json est présent');
    console.log('3. Lancez: npm run docker:deploy');

    this.rl.close();
  }

  generateEnvContent(config) {
    return `# Configuration Docker pour ChaseCart
# Généré automatiquement le ${new Date().toISOString()}

# === FIREBASE CONFIGURATION ===
FIREBASE_PROJECT_ID=${config.projectId || ''}
FIREBASE_API_KEY=${config.apiKey || ''}
FIREBASE_AUTH_DOMAIN=${config.authDomain || ''}
FIREBASE_STORAGE_BUCKET=${config.storageBucket || ''}
FIREBASE_MESSAGING_SENDER_ID=${config.messagingSenderId || ''}
FIREBASE_APP_ID=${config.appId || ''}
FIREBASE_MEASUREMENT_ID=${config.measurementId || ''}

# === APPLICATION CONFIGURATION ===
NODE_ENV=production
APP_NAME=ChaseCart
APP_VERSION=1.0.0

# === PORTS CONFIGURATION ===
FRONTEND_PORT=${config.frontendPort}
BACKEND_PORT=${config.backendPort}
NGINX_PORT=${config.nginxPort}

# === DOCKER CONFIGURATION ===
${config.dockerRegistry ? `DOCKER_REGISTRY=${config.dockerRegistry}` : '# DOCKER_REGISTRY=your-registry.com'}
DOCKER_TAG=${config.dockerTag}

# === DÉVELOPPEMENT ===
# Décommentez pour override en développement
# NODE_ENV=development
# FRONTEND_PORT=3001
# BACKEND_PORT=5001
`;
  }
}

// Exécuter la configuration
if (require.main === module) {
  const setup = new DockerSetup();
  setup.setupEnvironment().catch(console.error);
}

module.exports = DockerSetup;