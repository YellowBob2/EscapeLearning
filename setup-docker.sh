#!/bin/bash

# Script de configuration Docker pour EscapeLearn
# Ce script configure Docker pour éviter les problèmes de permissions

echo "🔧 Configuration Docker pour EscapeLearn"
echo ""

# Vérifier si Docker est installé
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé."
    echo "Installation de Docker..."
    sudo apt update
    sudo apt install -y docker.io docker-compose
    echo "✅ Docker installé"
else
    echo "✅ Docker est déjà installé"
fi

# Vérifier si le service Docker est actif
if ! systemctl is-active --quiet docker; then
    echo "🚀 Démarrage du service Docker..."
    sudo systemctl start docker
    sudo systemctl enable docker
    echo "✅ Service Docker démarré"
else
    echo "✅ Service Docker est actif"
fi

# Vérifier si l'utilisateur est dans le groupe docker
if groups | grep -q docker; then
    echo "✅ Vous êtes déjà dans le groupe docker"
else
    echo "👤 Ajout de votre utilisateur au groupe docker..."
    sudo usermod -aG docker $USER
    echo "✅ Vous avez été ajouté au groupe docker"
    echo ""
    echo "⚠️  IMPORTANT : Vous devez vous déconnecter et reconnecter votre session"
    echo "   OU exécuter la commande suivante dans un nouveau terminal :"
    echo "   newgrp docker"
    echo ""
    echo "Ensuite, vous pourrez exécuter 'docker-compose up -d' sans sudo"
fi

echo ""
echo "🎉 Configuration terminée !"
echo ""
echo "Pour démarrer PostgreSQL avec Docker :"
echo "  docker-compose up -d"
echo ""
echo "Pour vérifier que tout fonctionne :"
echo "  docker ps"

