
const request = require('supertest');
const chai = require('chai');
const expect = chai.expect;

describe('External Transfer', function() {
  let token;
  before(function(done) {
    request('http://localhost:3000')
      .post('/')
      .send({
        query: `mutation { login(username: "user1", password: "pass1") { token } }`
      })
      .end((err, res) => {
        if (err) return done(err);
        token = res.body.data.login.token;
        done();
      });
  });

  it('should succeed for a valid transfer', function(done) {
    request('http://localhost:3000')
      .post('/')
      .send({
        query: `mutation { externalTransfer(token: "${token}", toUsername: "user2", amount: 10) { success message balance } }`
      })
      .end((err, res) => {
        expect(err).to.be.null;
        const result = res.body.data.externalTransfer;
        expect(result).to.exist;
        expect(result.success).to.be.true;
        expect(result.message).to.equal('Transfer successful');
        expect(result.balance).to.be.a('number');
        done();
      });
  });

  it('should fail if sending more than balance', function(done) {
    request('http://localhost:3000')
      .post('/')
      .send({
        query: `mutation { externalTransfer(token: "${token}", toUsername: "user2", amount: 1000) { success message balance } }`
      })
      .end((err, res) => {
        expect(err).to.be.null;
        const result = res.body.data.externalTransfer;
        expect(result).to.exist;
        expect(result.success).to.be.false;
        expect(result.message).to.equal('Insufficient balance');
        expect(result.balance).to.be.a('number');
        done();
      });
  });

  it('should fail if no token is provided', function(done) {
    request('http://localhost:3000')
      .post('/')
      .send({
        query: `mutation { externalTransfer(token: "", toUsername: "user2", amount: 10) { success message balance } }`
      })
      .end((err, res) => {
        expect(err).to.be.null;
        const result = res.body.data.externalTransfer;
        expect(result).to.exist;
        expect(result.success).to.be.false;
        expect(result.message).to.equal('Invalid or expired token');
        expect(result.balance).to.be.null;
        done();
      });
  });
});
