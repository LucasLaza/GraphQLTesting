const { ApolloServer } = require('apollo-server');
const typeDefs = require('./views/typeDefs');
const resolvers = require('./views/resolvers');

const app = new ApolloServer({
  typeDefs,
  resolvers,
});

module.exports = app;
