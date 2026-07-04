const assert = require('node:assert');
const crypto = require('node:crypto');
const { issueToken } = require('./sign');

const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const privateKeyPem = privateKey.export({ type: 'pkcs1', format: 'pem' });

try {
  const token = issueToken({ sub: 'user-1' }, privateKeyPem);
  assert.strictEqual(typeof token, 'string', 'expected a signed token string');
  assert.strictEqual(token.split('.').length, 3, 'expected a three-part JWT');
  console.log('1 passing');
} catch (err) {
  console.error(err.stack || String(err));
  console.log('1 failing');
  process.exit(1);
}
