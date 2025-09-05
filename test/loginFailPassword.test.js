const assert = require('assert');
const fetch = require('node-fetch');

describe('Login Failure - Incorrect Password', function() {
  it('should return 400 for incorrect password', async function() {
    const response = await fetch('http://localhost:3000/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `mutation { login(username: "user1", password: "wrongpass") { token } }`
      })
    });
    const result = await response.json();
    assert(response.status === 400 || result.errors);
  });
});
