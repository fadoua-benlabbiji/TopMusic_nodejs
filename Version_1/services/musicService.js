const { createClient } = require('redis');

const client = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
client.on('error', (err) => console.error('Redis :', err.message));
client.connect().catch((err) => console.error('Redis :', err.message));

const TTL = 300; // 5 minutes

exports.RecupereMusic_Redis_URL = async (provider) => {
  const key = `top10:${provider.name}`;

  if (client.isReady) {
    const data = await client.get(key).catch(() => null);
    if (data) {
      console.log(`${provider.name} : depuis Redis`);
      return JSON.parse(data);
    }
  }

  console.log(`${provider.name} : appel de l'API`);
  const tracks = await provider.getTop10();

  if (client.isReady) {
    await client.set(key, JSON.stringify(tracks), { EX: TTL })
      .catch((err) => console.error('Redis :', err.message));
  }
  return tracks;
};