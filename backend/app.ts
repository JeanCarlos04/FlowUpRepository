import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import router from "./src/routes/routes.ts";
import path from "path";
import { fileURLToPath } from "url";
import cookieP from "cookie-parser";
import { createServer } from "http";
import { Server } from "socket.io";
import Chats from "./src/models/Chats.ts";
import Messages from "./src/models/Messages.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

const app = express();
app.use(cors({ origin: "http://localhost:3001", credentials: true }));
app.use(express.json());
app.use(cookieP());
app.use(router);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

export const server = createServer(app);

export const io = new Server(server, {
  cors: { origin: "http://localhost:3001", credentials: true },
});

io.on("connection", (socket) => {
  socket.on("sendMessage", async (data) => {
    const foundedChat = await Chats.findById(data._id);
    let createdChat = null;
    let createdMessage = null;

    if (!foundedChat) {
      createdChat = await Chats.create({
        user_1: data.sender_id,
        user_2: data.receive,
      });

      createdMessage = await Messages.create({
        chat_id: createdChat._id,
        sender_id: data.sender_id,
        message: data.message,
        createdAt: new Date(),
        replyingTo: data.replyingTo,
      });
    } else {
      createdMessage = await Messages.create({
        chat_id: foundedChat._id,
        sender_id: data.sender_id,
        message: data.message,
        replyingTo: data.replyingTo,
      });

      foundedChat.lastMessageDate = new Date();
      foundedChat.lastMessage = data.message;
      foundedChat.save();
    }

    io.emit(
      "returnMessage",
      await createdMessage.populate([
        { path: "sender_id", select: "username user_alias email avatar_url" },
        {
          path: "replyingTo",
          populate: {
            path: "sender_id",
            select: "username user_alias email avatar_url",
          },
        },
      ])
    );
    if (foundedChat) {
      io.emit(
        "returnChat",
        await foundedChat.populate([
          { path: "user_1", select: "username user_alias email avatar_url" },
          { path: "user_2", select: "username user_alias email avatar_url" },
        ])
      );
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/flowUpDataBase");
    console.log("🟢 CONEXION PERFECTA");
  } catch (err) {
    console.log("🔴 ERROR DE CONEXION");
  }
};

connectDB();

server.listen(process.env.PORT, () => {
  console.log("Escuchando en el puerto: " + process.env.PORT);
});
