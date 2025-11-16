import express from "express";
import { connectDB } from "./db/mongo.js";
import tranferRoutes from "./routes/transferRoutes.js";

const app = express();
app.use(express.json());

await connectDB();

app.use("/api", tranferRoutes);

app.listen(3000, () => console.log("Server started on port 3000"));
