const MusicProvider = require('../shared/MusicProvider');

class DeezerProvider extends MusicProvider {
  constructor() {
    super('Deezer', 'https://api.deezer.com/chart/0/tracks?limit=10');
  }

  parse(data) {
    return data.data.map(t => ({
      title: t.title, artist: t.artist.name, cover: t.album.cover_medium, url: t.link,
    }));
  }
}

module.exports = DeezerProvider;
