import mongoose from 'mongoose';

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/rajvir_portfolio';

/**
 * Connect to MongoDB. Credentials live only in environment variables and are
 * never logged. Only host and database name are written to the console.
 */
export async function connectDB(uri = process.env.MONGODB_URI || DEFAULT_URI) {
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: Number(process.env.MONGO_TIMEOUT_MS) || 8000,
  });
  const { host, name } = mongoose.connection;
  console.log(`[db] Connected to MongoDB at ${host}/${name}`);
  return mongoose.connection;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
}
