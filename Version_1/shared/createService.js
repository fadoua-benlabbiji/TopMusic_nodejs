const express = require('express');
const providerController = require('../controllers/providerController');

module.exports = (provider, port) => {
  const app = express();
  app.get('/top10', providerController(provider));
  app.listen(port, () => console.log(`${provider.name} sur le port ${port}`));
};