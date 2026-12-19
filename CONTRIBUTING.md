# Contribuer à YallahApps

Merci de vouloir aider la communauté ! YallahApps est gratuit, open source et
fait pour durer : chaque test, traduction et correction compte.

## Façons de contribuer

- **Tester** sur ton PC et rapporter la compatibilité des applications
  (`docs/COMPATIBILITE.md`, modèle d'Issue en français)
- **Traduire** : les textes sont dans `src/locales/` et `src/i18n/`
  (le français est la langue de référence du projet, l'arabe et l'anglais sont bienvenus)
- **Corriger / améliorer le code** : fork, branche, Pull Request
- **Aider les débutants** dans les Issues, avec patience et en français simple

## Développement

```powershell
npm ci
npm test
npm start
```

La compilation de l'installeur Windows se fait gratuitement par GitHub Actions
(`.github/workflows/release.yml`) à chaque tag `v*`.

## Règles à ne jamais casser

- Gratuit pour toujours : pas de version payante, pas de publicité
- Aucune télémétrie, aucun compte, tout reste sur le PC de l'utilisateur
- Sécurité : permissions demandées à l'utilisateur, micro/caméra coupés par défaut
- Ne pas redistribuer les composants Google : téléchargement depuis Google uniquement
- Ne pas contourner Play Integrity, les DRM, les anti-triches ou les protections bancaires
- Garder les mentions de licence MIT d'ApkStart (voir `NOTICE.md`)
