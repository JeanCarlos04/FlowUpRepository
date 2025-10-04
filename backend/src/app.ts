import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/postsRoutes.ts";
import path from "path";import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();
app.use(express.json());
dotenv.config({ path: "../.env" });
app.use(cors());
app.use(router);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/flowUpDataBase");
    console.log("🟢 CONEXION PERFECTA");
  } catch (err) {
    console.log(err);
    console.log("🔴 ERROR DE CONEXION");
  }
};

connectDB();

app.listen(PORT, () => {
  console.log("Escuchando en el puerto: " + PORT);
});
