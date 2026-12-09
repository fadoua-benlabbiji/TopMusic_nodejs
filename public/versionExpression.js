import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = 3000;
const APPLE_URL = 'https://rss.applemarketingtools.com/api/v2/us/music/most-played/10/songs.json';
const PUBLIC_DIR = path.join(__dirname, 'public');

const app = express();

// Route API : Express/Node récupère les données chez Apple
app.get('/api/top', async (req, res) => {
  try {
    const response = await fetch(APPLE_URL);
    if (!response.ok) throw new Error('Apple a répondu ' + response.status);
    const data = await response.json();
    res.json(data); // writeHead + JSON.stringify + end
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// Fichiers statiques : '/' sert automatiquement index.html
app.use(express.static(PUBLIC_DIR));

// 404 pour tout le reste
app.use((req, res) => {
  res.status(404).send('Page introuvable');
});

app.listen(PORT, () => console.log('Serveur sur le port ' + PORT));