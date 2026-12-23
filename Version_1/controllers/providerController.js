const musicService = require('../services/musicService');

module.exports = (provider) => async (req, res) => {
  try {
    const tracks = await musicService.RecupereMusic_Redis_URL(provider);
    res.json({ provider: provider.name, tracks });
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: 'Service musical indisponible' });
  }
};