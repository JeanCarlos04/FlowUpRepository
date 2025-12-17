import { timeStamp } from "console";
import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema(
  {
    user_1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },

    user_2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    lastMessage: { type: String },
    lastMessageDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("chats", ChatSchema);
