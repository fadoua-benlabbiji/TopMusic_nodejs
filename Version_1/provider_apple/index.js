const createService = require('../shared/createService');
const AppleProvider = require('./AppleProvider');

createService(new AppleProvider(), 3001);
