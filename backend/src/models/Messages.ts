import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema(
  {
    chat_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "chats",
      required: true,
    },
    sender_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    message: { type: String },
    imgs: [{ type: String }],
    seen: { type: Boolean, default: false },
    replyingTo: { type: mongoose.Schema.Types.ObjectId, ref: "messages" },
  },
  { timestamps: true }
);

export default mongoose.model("messages", MessageSchema);
