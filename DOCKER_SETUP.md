# 🐳 Configuration Docker pour EscapeLearn

## ❌ Problème rencontré

L'erreur `PermissionError: [Errno 13] Permission denied` indique que votre utilisateur n'a pas les permissions nécessaires pour accéder au socket Docker.

## ✅ Solutions

### Solution 1 : Ajouter votre utilisateur au groupe docker (Recommandé)

Exécutez ces commandes dans votre terminal :

```bash
# Ajouter votre utilisateur au groupe docker
sudo usermod -aG docker $USER

# Recharger les groupes (vous pouvez aussi vous déconnecter/reconnecter)
newgrp docker

# Tester que ça fonctionne
docker ps
```

**Important** : Après `usermod`, vous devez soit :
- Vous déconnecter et reconnecter votre session
- Ouvrir un nouveau terminal
- Exécuter `newgrp docker` dans le terminal actuel

### Solution 2 : Utiliser le script d'installation automatique

```bash
./setup-docker.sh
```

Ce script va :
1. Vérifier que Docker est installé
2. Démarrer le service Docker si nécessaire
3. Vous ajouter au groupe docker

### Solution 3 : Utiliser sudo (temporaire, non recommandé)

Si vous ne pouvez pas vous reconnecter maintenant, vous pouvez utiliser sudo :

```bash
sudo docker-compose up -d
```

⚠️ **Attention** : Utiliser sudo peut créer des fichiers avec les permissions root, ce qui peut causer des problèmes plus tard.

## 🚀 Après la configuration

Une fois que vous êtes dans le groupe docker, vous pouvez démarrer PostgreSQL :

```bash
# Démarrer PostgreSQL
docker-compose up -d

# Vérifier que le conteneur tourne
docker ps

# Voir les logs
docker-compose logs

# Arrêter PostgreSQL
docker-compose down
```

## 🔍 Vérification

Pour vérifier que tout fonctionne :

```bash
# Vérifier que vous êtes dans le groupe docker
groups

# Vérifier que Docker fonctionne
docker ps

# Vérifier que docker-compose fonctionne
docker-compose version
```

## 📝 Notes

- Le service Docker doit être actif : `sudo systemctl status docker`
- Si vous rencontrez toujours des problèmes, redémarrez votre machine
- Les permissions Docker sont persistantes après ajout au groupe

