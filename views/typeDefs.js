const { gql } = require('apollo-server');

const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    balance: Int!
  }

  type LoginResponse {
    token: String
    user: User
  }

  type SendMoneyResponse {
    success: Boolean
    message: String
    balance: Int
    user: User
  }

  type Query {
    _empty: String
  }

  type Mutation {
    login(username: String!, password: String!): LoginResponse
    verifyToken(token: String!): String
    externalTransfer(token: String!, toUsername: String!, amount: Int!): SendMoneyResponse
  }
`;

module.exports = typeDefs;
