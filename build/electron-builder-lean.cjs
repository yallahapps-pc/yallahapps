'use strict';
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// Installeur YallahApps "léger" : aucun moteur Android embarqué.
// Au premier lancement, YallahApps télécharge l'émulateur et l'image Android
// depuis les serveurs officiels de Google (dl.google.com) : on ne redistribue
// pas les composants Google, et l'installeur reste petit.
const config = yaml.load(fs.readFileSync(path.join(__dirname, '../electron-builder.yml'), 'utf8'));
module.exports = {
  ...config,
  directories: { ...config.directories, output: 'dist/release' },
  extraResources: [],
  publish: null,
};
