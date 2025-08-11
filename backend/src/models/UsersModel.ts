import mongoose from "mongoose";

const usersSchema = new mongoose.Schema({
  user_name: String, // ✅
  user: String, // ✅
  email: String, // ✅
  password_hash: String, // ✅
  avatar_url: String, // ✅
  bio: String, // ✅
  location: String, // ✅
  banner_url: String, // ✅
  followers_count: Number, // ✅
  following_count: Number, // ✅
  posts_count: Number, // ✅
  created_at: Date, // ✅
  is_private: Boolean, // ✅
  is_following: Boolean, // ✅
  is_verified: Boolean, // ✅
  reputation: Number, // ✅
});

export const DataUser = mongoose.model("users", usersSchema);

/*
Mi type Users:

export type Users = {
  id: `${string}-${string}-${string}-${string}-${string}`; // ✅
  user: string; // ✅
  user_name: string; // ✅
  avatar_url: string; // ✅
  is_verified?: boolean; // ✅
  password_hash: string; // ✅
  bio?: string; // ✅
  location?: string; // ✅
  banner_url?: string; // ✅
  followers_count?: number; // ✅
  following_count?: number; // ✅
  posts_count?: number; // ✅
  created_at?: Date | string; // ✅
  email?: string; // ✅
  is_private?: boolean; // ✅
  is_following?: boolean; // ✅
};
*/

/*
Mi type Users:

export type Users = {
  id: `${string}-${string}-${string}-${string}-${string}`; // ✅
  user: string; // ✅
  user_name: string; // ✅
  avatar_url: string; // ✅
  is_verified?: boolean; // ✅
  password_hash: string; // ✅
  bio?: string; // ✅
  location?: string; // ✅
  banner_url?: string; // ✅
  followers_count?: number; // ✅
  following_count?: number; // ✅
  posts: Post[]; // ✅
  comments: Post[]; // ✅
  created_at?: Date | string; // ✅
  email?: string; // ✅
  is_private?: boolean; // ✅
  is_following?: boolean; // ✅
};
*/
