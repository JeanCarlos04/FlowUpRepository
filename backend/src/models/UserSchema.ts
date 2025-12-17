import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    user_alias: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    links: { type: [String], default: [] },
    avatar_url: {
      type: String,
      default: "usuarioNulo.jpg",
    },
    is_verified: { type: Boolean, default: false },
    bio: String,
    location: { type: String, default: "No especified" },
    followers_count: {
      type: Number,
      default: 0,
    },
    media: [String],
    followers: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Users", default: [] },
    ],
    following: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Users", default: [] },
    ],
    following_count: {
      type: Number,
      default: 0,
    },
    post_count: {
      type: Number,
      default: 0,
    },
    likes: [
      { type: mongoose.Schema.Types.ObjectId, ref: "posts", default: [] },
    ],
    is_private: { type: Boolean, default: false },
    notifications: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Notifications",
        default: [],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Users", userSchema);
