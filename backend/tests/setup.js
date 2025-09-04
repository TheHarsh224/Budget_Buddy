const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { app, start } = require('../server');

let mongod;
let listener;

beforeAll(async () => {
  process.env.JWT_SECRET = 'testsecret';
  mongod = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongod.getUri();
  listener = await start();
});

afterAll(async () => {
  if (listener) listener.close();
  await mongoose.connection.close();
  if (mongod) await mongod.stop();
});

afterEach(async () => {
  const collections = await mongoose.connection.db.collections();
  for (const collection of collections) {
    await collection.deleteMany({});
  }
});

module.exports = { app };


