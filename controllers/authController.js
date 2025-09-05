
const jwt = require('jsonwebtoken');
const { ApolloError } = require('apollo-server');
const users = require('../models/userModel');

const JWT_SECRET = 'defaultsecret';
const JWT_EXPIRES_IN = '1h';

const login = ({ username, password }) => {
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    throw new ApolloError('Invalid username or password', 'BAD_USER_INPUT');
  }
  const token = jwt.sign({ id: user.id, username: user.username, balance: user.balance }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return {
    token,
    user: { id: user.id, username: user.username, balance: user.balance }
  };
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    throw new Error('Invalid or expired token');
  }
};

const externalTransfer = ({ token, toUsername, amount }) => {
  let payload;
  try {
    payload = verifyToken(token);
  } catch (err) {
    throw new ApolloError('Invalid or expired token', 'UNAUTHORIZED');
  }
  const fromUser = users.find(u => u.username === payload.username);
  const toUser = users.find(u => u.username === toUsername);
  if (!toUser) {
    throw new ApolloError('Recipient not found', 'BAD_USER_INPUT');
  }
  if (amount > fromUser.balance) {
    throw new ApolloError('Insufficient balance', 'INSUFFICIENT_BALANCE');
  }
  fromUser.balance -= amount;
  toUser.balance += amount;
  return {
    success: true,
    message: 'Transfer successful',
    balance: fromUser.balance,
    user: { id: fromUser.id, username: fromUser.username, balance: fromUser.balance }
  };
};

module.exports = { login, verifyToken, externalTransfer };
