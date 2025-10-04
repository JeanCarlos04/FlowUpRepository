import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    toUser: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "Users" },
    type: {
      type: String,
      required: true,
      enum: ["like", "comment", "follow", "system"],
    },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    post: { type: mongoose.Schema.Types.ObjectId, ref: "posts" },
    comment: { type: mongoose.Schema.Types.ObjectId, ref: "comments" },
  },
  { timestamps: true }
);

export default mongoose.model("Notifications", notificationSchema);
