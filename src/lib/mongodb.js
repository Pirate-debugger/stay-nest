import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || '';
const options = {};

let client;
let clientPromise;

if (!uri) {
  // During build time, provide a dummy promise that rejects at runtime
  clientPromise = new Promise((_, reject) =>
    reject(new Error('MONGODB_URI is not defined'))
  );
} else if (process.env.NODE_ENV === 'development') {
  // Use a global variable so the client is preserved across HMR
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;
