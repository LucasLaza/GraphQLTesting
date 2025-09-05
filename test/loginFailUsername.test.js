const assert = require('assert');
const fetch = require('node-fetch');

describe('Login Failure - Incorrect Username', function() {
  it('should return 400 for incorrect username', async function() {
    const response = await fetch('http://localhost:3000/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `mutation { login(username: "wronguser", password: "pass1") { token } }`
      })
    });
    const result = await response.json();
    assert(response.status === 400 || result.errors);
  });
});
