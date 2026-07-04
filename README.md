# jwt-issue-fixture

A tiny service module that issues a signed session token using an RSA private key.

Its test suite passes on `jsonwebtoken@8.5.1` and fails on `jsonwebtoken@9.0.0`
(9.0.0 rejects `sign()` with an asymmetric key unless the algorithm is given),
which makes it a controlled fixture for a **tested** major-version upgrade.

```
npm install
npm test
```
