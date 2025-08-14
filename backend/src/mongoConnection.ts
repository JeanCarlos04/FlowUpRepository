import dotenv from "dotenv";
import path from "path";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import postsRoutes from "./routes/postsRoutes";
import authRoutes from "./routes/authRoutes";
import profileRoutes from "./routes/profileRoutes";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
const PORT = process.env.PORT || 3001;

// console.log("JWT_SECRET:", process.env.JWT_SECRET);
// console.log("MONGO_URI:", process.env.MONGO_URI);

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/flowUpDataBase")
  .then(() => console.log("🟢 Conectado a MongoDB"))
  .catch((err) => console.error("🔴 Error:", err));

// Rutas

app.use("/api/posts", postsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/uploads", express.static("uploads"));

// Servir la carpeta uploads para que las imágenes sean accesibles
app.use("/uploads", express.static("uploads"));

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
