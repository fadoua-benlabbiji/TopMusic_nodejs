// test.js — lancer avec : node test.js (Node 18+)
const APPLE_URL = 'https://rss.applemarketingtools.com/api/v2/us/music/most-played/10/songs.json';

const titre = (texte) => {
  console.log('\n');
  console.log('==================================================');
  console.log('  ' + texte);
  console.log('==================================================');
};

const main = async () => {
  // 1. fetch -> Promise
  titre('1. fetch(APPLE_URL)  ->  Promise');
  const promise = fetch(APPLE_URL);
  console.log('valeur :', promise);
  console.log('typeof :', typeof promise);
  console.log('classe :', promise.constructor.name);

  // 2. await -> Response
  titre('2. await promise  ->  objet Response');
  const response = await promise;
  console.log('typeof          :', typeof response);
  console.log('classe          :', response.constructor.name);
  console.log('response.ok     :', response.ok, '(' + typeof response.ok + ')');
  console.log('response.status :', response.status, '(' + typeof response.status + ')');
  console.log('response.url    :', response.url, '(' + typeof response.url + ')');

  // 3. response.json() -> Promise
  titre('3. response.json()  ->  Promise');
  const jsonPromise = response.json();
  console.log('valeur :', jsonPromise);
  console.log('typeof :', typeof jsonPromise);
  console.log('classe :', jsonPromise.constructor.name);

  // 4. await -> objet JS
  titre('4. await jsonPromise  ->  objet JS (data)');
  const data = await jsonPromise;
  console.log('typeof       :', typeof data);
  console.log('tableau ?    :', Array.isArray(data));
  console.log('clés         :', Object.keys(data));
  console.log('data.feed.title :', data.feed.title);
  console.log('nb chansons     :', data.feed.results.length);
  console.log('1re chanson     :');
  console.dir(data.feed.results[0], { depth: 1 });

  // 5. JSON.stringify -> string
  titre('5. JSON.stringify(data)  ->  string');
  const text = JSON.stringify(data);
  console.log('typeof  :', typeof text);
  console.log('longueur:', text.length, 'caractères');
  console.log('début   :', text.slice(0, 150) + '...');

  // 6. JSON.parse -> objet
  titre('6. JSON.parse(text)  ->  objet JS');
  const back = JSON.parse(text);
  console.log('typeof :', typeof back);
  console.log('même titre ? :', back.feed.title === data.feed.title);
};

main().catch((err) => console.log('Erreur :', err.message));