const createService = require('../shared/createService');
const DeezerProvider = require('./DeezerProvider');

createService(new DeezerProvider(), 3002);
