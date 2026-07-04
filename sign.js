const jwt = require('jsonwebtoken');

// Issue a signed session token for a user, using the service's RSA private key.
function issueToken(payload, privateKeyPem) {
  return jwt.sign(payload, privateKeyPem);
}

module.exports = { issueToken };
