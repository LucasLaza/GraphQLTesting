const assert = require('assert');
const fetch = require('node-fetch');

describe('Login Success', function() {
  it('should return 200 and a token for valid credentials', async function() {
    const response = await fetch('http://localhost:3000/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `mutation { login(username: "user1", password: "pass1") { token } }`
      })
    });
    const result = await response.json();
    assert(response.status === 200);
    assert(result.data.login.token);
  });
});
