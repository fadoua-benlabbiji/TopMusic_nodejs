//la bibliothèque qui permet de créer le serveur.
const express = require('express');
const path = require('path');
const { getChart } = require('./controllers/webController');
//Crée l'application, c'est-à-dire le serveur
const app = express();
//Rend accessibles les fichiers du dossier public
app.use(express.static(path.join(__dirname, 'public')));
//Quand une requête GET arrive sur cette URL, Express appelle getChart
app.get('/api/charts/:provider', getChart);
//Démarre le serveur sur le port 3000
app.listen(3000, () => console.log('http://localhost:3000'));