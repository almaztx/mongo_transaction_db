import { client } from "../db/mongo.js";

export async function transferMoney(req, res) {
  const { from, to, amount } = req.body;

  const session = client.startSession();
  const db = client.db("mongo_transaction_db");

  const users = db.collection("users");
  const transactions = db.collection("transactions");

  try {
    session.startTransaction();

    // Проверка наличия пользователей
    const userFrom = await users.findOne({ _id: from }, { session });
    const userTo = await users.findOne({ _id: to }, { session });
    if (!userFrom || !userTo) {
      throw new Error("Пользователь не найден");
    }

    // Проверка баланса
    if (userFrom.balance < amount) {
      throw new Error("Недостаточно средств");
    }

    // Обновляем баланс
    await users.updateOne(
      { _id: from },
      { $inc: { balance: -amount } },
      { session }
    );

    await users.updateOne(
      { _id: to },
      { $inc: { balance: amount } },
      { session }
    );

    // Записываем операции
    await transactions.insertOne(
      { userId: from, amount: -amount, date: new Date() },
      { session }
    );

    await transactions.insertOne(
      { userId: to, amount: amount, date: new Date() },
      { session }
    );

    await session.commitTransaction();

    return res.json({ message: "Перевод успешно выполнен" });
  } catch (err) {
    await session.abortTransaction();
    return res.status(400).json({ error: err.message });
  } finally {
    session.endSession();
  }
}
