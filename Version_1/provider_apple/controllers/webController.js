const providers = {
  apple: process.env.APPLE_URL || 'http://localhost:3001',
  deezer: process.env.DEEZER_URL || 'http://localhost:3002',
};

exports.getChart = async (req, res) => {
  const id = req.params.provider;
  if (!Object.hasOwn(providers, id)) return res.status(404).json({ error: 'Provider inconnu' });
  try {
    const r = await fetch(`${providers[id]}/top10`, { signal: AbortSignal.timeout(10000) });
    res.status(r.status).json(await r.json());
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: 'Provider injoignable' });
  }
};