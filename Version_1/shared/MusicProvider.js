class MusicProvider {
  constructor(name, url) {
    this.name = name;
    this.url = url;
  }

  async getTop10() {
    const res = await fetch(this.url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`${this.name} HTTP ${res.status}`);
    return this.parse(await res.json()).slice(0, 10).map((t, i) => ({ rank: i + 1, ...t }));
  }

  parse() {
    throw new Error('parse() doit être implémentée');
  }
}

module.exports = MusicProvider;
