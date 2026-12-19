# YallahApps

> **Yallah ! Tes apps mobiles sur ton PC, gratuitement.**

YallahApps est un outil Windows **gratuit et open source** qui permet d'installer et d'utiliser des applications Android (via le Play Store ou des fichiers APK) comme des programmes Windows normaux : icône sur le bureau, fenêtre propre pour chaque app, entrée dans le menu Démarrer.

Projet communautaire porté par **izmar**, budget **0 €** : pas de version payante, pas de publicité, pas d'abonnement, aucune télémétrie.

## Comment ça marche, honnêtement

Pas de magie « sans émulateur » : un Android complet tourne en arrière-plan, caché, grâce à l'émulateur officiel de Google et une image Android avec Google Play — comme un téléphone invisible dans ton PC. YallahApps est le « majordome » : il installe les apps dans cet Android caché, crée les raccourcis Windows et affiche chaque app dans sa propre fenêtre. Le Play Store fonctionne à l'intérieur, avec ton compte Google.

**Limites à connaître :** certaines apps détectent l'émulateur et refusent de fonctionner (applications bancaires, DRM, anti-triche de certains jeux, Play Integrity). YallahApps ne contourne pas ces protections.

**Configuration conseillée :** Windows 10/11 64 bits, 8 Go de RAM, 4 Go de disque libre, virtualisation activée.

## État du projet

En construction, par lots :

- [x] Lot 1 — Clone et audit de la base technique
- [ ] Lot 2 — Identité YallahApps + interface en français
- [ ] Lot 3 — Sécurité : fin des permissions automatiques, micro coupé par défaut
- [ ] Lot 4 — Distribution gratuite (GitHub Releases, guide en français)
- [ ] Lot 5 — Bêta communautaire et tableau de compatibilité
- [ ] Lot 6 — Microsoft Store (MSIX)

## Origine et licence

YallahApps est un fork d'[ApkStart](https://github.com/RoutineMiku/apkstart) de RoutineMiku, sous licence **MIT** (voir `LICENSE` et `NOTICE.md`). Merci à eux.

Projet communautaire **non affilié** à Google, Microsoft ou au Play Store. Android et Google Play sont des marques de Google LLC.
