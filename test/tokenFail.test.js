const assert = require('assert');
const fetch = require('node-fetch');

describe('Login Failure - Invalid/Expired Token', function() {
  it('should return 401 for invalid/expired token', async function() {
    const response = await fetch('http://localhost:3000/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `mutation { verifyToken(token: "invalidtoken") }`
      })
    });
    const result = await response.json();
    assert(response.status === 401 || result.errors);
  });
});
