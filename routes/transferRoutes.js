import express from "express";
import { transferMoney } from "../controllers/transferController.js";
import { client } from "../db/mongo.js";

const router = express.Router();

// Инициализация тестовых данных
router.post("/init", async (req, res) => {
  const db = client.db("mongo_transaction_db");
  const users = db.collection("users");
  const transactions = db.collection("transactions");

  await users.deleteMany({});
  await transactions.deleteMany({});

  await users.insertMany([
    { _id: 1, name: "John Doe", balance: 500 },
    { _id: 2, name: "Jane Doe", balance: 1000 },
  ]);

  return res.json({ message: "Тестовые данные созданы" });
});

// Выполнение транзакции
router.post("/transfer", transferMoney);

// Получение всех пользователей
router.get("/users", async (req, res) => {
  const db = client.db("mongo_transaction_db");
  const users = await db.collection("users").find().toArray();
  res.json(users);
});

// Получение всех транзакций
router.get("/transactions", async (req, res) => {
  const db = client.db("mongo_transaction_db");
  const transactions = await db.collection("transactions").find().toArray();
  res.json(transactions);
});

export default router;
