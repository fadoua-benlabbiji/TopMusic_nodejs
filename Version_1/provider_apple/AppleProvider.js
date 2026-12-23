const MusicProvider = require('../shared/MusicProvider');

class AppleProvider extends MusicProvider {
  constructor(country = process.env.APPLE_COUNTRY || 'fr') {
    super('Apple Music', `https://rss.marketingtools.apple.com/api/v2/${country}/music/most-played/10/songs.json`);
  }

  parse(data) {
    return data.feed.results.map(s => ({
      title: s.name, artist: s.artistName, cover: s.artworkUrl100, url: s.url,
    }));
  }
}

module.exports = AppleProvider;
