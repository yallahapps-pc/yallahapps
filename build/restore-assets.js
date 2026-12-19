'use strict';
// Régénère les fichiers binaires essentiels (icônes YallahApps, seed) encodés
// en base64 dans build/assets.b64.json. Permet de publier le projet via des
// outils qui ne transportent que du texte, sans perdre les icônes.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'assets.b64.json'), 'utf8'));
for (const [rel, b64] of Object.entries(data)) {
  const dest = path.join(root, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(b64, 'base64'));
}
console.log('Assets restaurés :', Object.keys(data).length, 'fichiers');
