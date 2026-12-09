import http from 'http'; //pour creer un serveur
import fs from 'fs';   //lecture des fichier
import path from 'path'; //manipuler les chemins
import { fileURLToPath } from 'url'; //fonction de conversion url vers chemin
//fichier javascript en cours 
const __dirname = path.dirname(fileURLToPath(import.meta.url));  //url contient le fichier js encours

const PORT = 3000;
const APPLE_URL = 'https://rss.applemarketingtools.com/api/v2/us/music/most-played/10/songs.json';
//assemble des morceau de chemin
const PUBLIC_DIR = path.join(__dirname, 'public');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8'
};
//exécuté à chaque requête HTTP reçue par le serveur
http.createServer(async (req, res) => {
  // Route API : Node récupère les données chez Apple
  if (req.url === '/api/top') {
    try {
      //fetch return promise ---> reponse object js
      const response = await fetch(APPLE_URL);
      if (!response.ok) throw new Error('Apple a répondu ' + response.status);
      //json return promise
      //data est un objet js
      //transformation objet en string (text json)
      const data = await response.json();
      console.log('data :', data);
      console.log('type de data :', typeof data);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      //object to text json
      return res.end(JSON.stringify(data));
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: err.message }));
    }
  }

  // Fichiers statiques (index.html, style.css, script.js) //decoupe une chaine
  const urlPath = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  //netoyeage de url \\ .. 
  const filePath = path.join(PUBLIC_DIR, path.normalize(urlPath));

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Interdit');
  }
  //quand la lecture se termine
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('Page introuvable');
    }
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(filePath)] || 'application/octet-stream'
    });
    res.end(content);
  });
}).listen(PORT, () => console.log('Serveur sur le port ' + PORT));