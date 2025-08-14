import mongoose from "mongoose";

const usersSchema = new mongoose.Schema({
  user_name: String,
  user: String,
  email: String,
  password_hash: String,
  avatar_url: String,
  bio: String,
  location: String,
  banner_url: String,
  followers_count: { type: Number, default: 0 },
  following_count: { type: Number, default: 0 },
  posts_count: Number,
  created_at: Date,
  is_private: Boolean,
  is_following: Boolean,
  is_verified: Boolean,
  reputation: Number,

  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
});

export const DataUser = mongoose.model("users", usersSchema);
