import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test_secret_key_for_jest_do_not_use_in_prod";
process.env.JWT_EXPIRES_IN = "1h";
process.env.GEMINI_API_KEY = "test-gemini-key";
process.env.CLIENT_URL = "http://localhost:5173";

let mongod: MongoMemoryServer;

/**
 * Call this at the top of any test file that needs a real MongoDB connection
 * (integration tests hitting Express routes). Pure unit tests (validators,
 * exporters) should NOT import this — they don't need a database and this
 * avoids requiring network access to download the mongodb-memory-server
 * binary just to run them.
 */
export const useTestDatabase = () => {
  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    process.env.MONGO_URI = mongod.getUri();
    await mongoose.connect(process.env.MONGO_URI);
  });

  afterEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongod.stop();
  });
};
