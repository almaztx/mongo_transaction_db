import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017/?replicaSet=rs0";
const dbName = "mongo_transaction_db";

const client = new MongoClient(url);

export async function connectDB() {
  await client.connect();
  console.log("Connected to MongoDB");
  return client.db(dbName);
}
export { client };
