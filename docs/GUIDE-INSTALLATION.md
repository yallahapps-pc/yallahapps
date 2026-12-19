# Guide d'installation YallahApps

> **Yallah ! Tes apps mobiles sur ton PC, gratuitement.**

## Avant de commencer

- **Windows 10 ou 11, 64 bits**
- **8 Go de RAM** conseillés (4 Go minimum, ce sera lent)
- **4 Go de disque libre** minimum
- **Virtualisation activée** : c'est un réglage du BIOS/UEFI de ton PC. YallahApps te dira au premier lancement si elle est désactivée. Si les fenêtres s'ouvrent et se referment en boucle au lancement d'une app, c'est presque toujours ça : redémarre, entre dans le BIOS (touche Suppr ou F2 au démarrage), mets **SVM Mode** (AMD) ou **Intel VT-x** (Intel) sur **Enabled**, enregistre et redémarre. Active aussi « Plateforme de l'hyperviseur Windows » dans les fonctionnalités Windows, puis redémarre encore une fois.
- Une connexion internet pour le premier lancement (téléchargement du moteur Android depuis Google, environ 1 à 1,5 Go).

## Étape 1 — Télécharger

Télécharge le dernier installeur `YallahApps-x.y.z-Setup.exe` depuis la page **Releases** du dépôt GitHub du projet. Ne télécharge YallahApps **que** depuis cette page officielle : les copies sur d'autres sites peuvent contenir des virus.

Tu peux vérifier l'empreinte SHA-256 du fichier avec le fichier `.sha256` fourni à côté.

## Étape 2 — L'écran bleu « Windows a protégé votre PC »

YallahApps est un projet communautaire gratuit, sans certificat payant : Windows affichera donc un écran bleu SmartScreen. C'est normal pour un logiciel gratuit non signé, et ça ne veut pas dire qu'il y a un virus.

1. Clique sur **Informations complémentaires**
2. Clique sur **Exécuter quand même**

## Étape 3 — Installer

Suis l'assistant d'installation. YallahApps s'installe pour ton utilisateur Windows, **sans droits administrateur**. Tu peux choisir le dossier d'installation (évite un disque presque plein).

## Étape 4 — Premier lancement

Au premier lancement, YallahApps :

1. Vérifie ton PC (RAM, disque, virtualisation)
2. Télécharge le moteur Android depuis les serveurs officiels de Google
3. Prépare ton « téléphone invisible » dans le PC

Cette étape prend quelques minutes selon ta connexion. Les lancements suivants sont beaucoup plus rapides.

## Étape 5 — Installer tes applications

Deux façons :

- **Le Play Store** (recommandé) : ouvre-le depuis YallahApps, connecte-toi avec ton compte Google comme sur un téléphone, installe tes apps. YallahApps ne voit jamais ton mot de passe Google.
- **Un fichier APK** : double-clique un fichier `.apk` ou glisse-le dans YallahApps. Un avertissement s'affichera : n'installe que des APK de sources de confiance.

Chaque application aura son icône sur le bureau et sa propre fenêtre, comme un programme Windows normal.

**Mettre Android en français (une seule fois)** : l'interface de YallahApps est en français, mais Android peut démarrer en anglais. Ouvre les réglages Android > **System > Languages > Add a language**, choisis **Français (France)** et mets-le en première position. Tout Android et le Play Store passeront en français, et ça reste enregistré.

**C'est quoi `qemu-system-x86_64` dans le Gestionnaire des tâches ?** C'est le moteur Android caché de YallahApps, ton « téléphone invisible ». Pendant un flux vidéo, il peut prendre environ 3 à 4 Go de RAM : c'est normal. Il reste en arrière-plan après la fermeture des apps pour redémarrer vite, en consommant beaucoup moins.

## Sécurité et vie privée

- Aucune télémétrie, aucune publicité, aucun compte YallahApps : tout reste sur ton PC.
- **Micro et caméra coupés par défaut** : tu les actives toi-même dans les réglages si tu en as besoin.
- Les permissions des applications te sont demandées par Android, comme sur un téléphone : rien n'est accordé en silence.
- Tes fichiers partagés avec les applications sont dans le dossier `YallahAppsPartage` de ton dossier utilisateur.

## Limites honnêtes

- Certaines applications détectent l'émulateur et refusent de fonctionner : applications bancaires, Netflix en HD (DRM), certains jeux avec anti-triche. YallahApps ne contourne pas ces protections.
- Les performances dépendent de ton PC : les gros jeux 3D peuvent ramer sur une petite configuration.
- Consulte le tableau de compatibilité (`docs/COMPATIBILITE.md`) et aide la communauté en rapportant tes tests.

## Désinstaller

Panneau de configuration Windows → Applications → YallahApps → Désinstaller.
Tes données Android restent dans `%USERPROFILE%\YallahApps` : supprime ce dossier à la main si tu veux tout effacer.

## Besoin d'aide ?

Ouvre une **Issue** sur le dépôt GitHub (modèles en français : bug, application qui ne marche pas, traduction). Décris ton PC (Windows, RAM, processeur), l'application concernée et le message d'erreur exact.
