const { login, verifyToken, externalTransfer } = require('../controllers/authController');

const resolvers = {
  Mutation: {
    login: (_, { username, password }) => {
      try {
        return login({ username, password });
      } catch (err) {
        throw new Error(err.message);
      }
    },
    verifyToken: (_, { token }) => {
      try {
        const payload = verifyToken(token);
        return `Token valid for user: ${payload.username}`;
      } catch (err) {
        throw new Error(err.message);
      }
    },
    externalTransfer: (_, { token, toUsername, amount }) => {
      return externalTransfer({ token, toUsername, amount });
    }
  }
};

module.exports = resolvers;
