import mongoose from "mongoose";

const replySchema = new mongoose.Schema(
  {
    user: {
      id: String,
      user_alias: String,
      user_name: String,
      avatar_url: String,
      is_verified: Boolean,
      is_following: Boolean,
    },
    _id: String,
    text: String,
    imgs: [String],
    video_url: [String],
    created_at: { type: Date, default: Date.now },
    likes: { type: Number, default: 0 },
    usersWhoLiked: { type: [String], default: [] }, // <--- AGREGAR ESTA LÍNEA
    shares: Number,
    is_liked_by_current_user: Boolean,
    location: String,
    tags: [String],
    hash_content: String,
    replyingTo: String,
    repliedCommentID: String,
  },
  { _id: false }
);

const commentSchema = new mongoose.Schema(
  {
    user: {
      id: String,
      user_alias: String,
      user_name: String,
      avatar_url: String,
      is_verified: Boolean,
      is_following: Boolean,
    },
    _id: String,
    text: String,
    imgs: [String],
    video_url: [String],
    created_at: { type: Date, default: Date.now },
    likes: { type: Number, default: 0 },
    usersWhoLiked: { type: [String], default: [] }, // <--- AGREGAR ESTA LÍNEA
    shares: Number,
    is_liked_by_current_user: Boolean,
    location: String,
    tags: [String],
    hash_content: String,
    replies: { type: [replySchema], default: [] }, // solo replies
    replyingTo: String,
    repliedCommentID: String,
  },
  { _id: false }
);

const postSchema = new mongoose.Schema({
  user: {
    id: String,
    user_alias: String,
    user_name: String,
    avatar_url: String,
    is_verified: Boolean,
    is_following: Boolean,
  },
  _id: String,
  text: String,
  imgs: [String],
  video_url: [String],
  created_at: { type: Date, default: Date.now },
  likes: { type: Number, default: 0 },
  usersWhoLiked: { type: [String], default: [] }, // <-- aquí
  shares: Number,
  is_liked_by_current_user: Boolean,
  location: String,
  tags: [String],
  comments: { type: [commentSchema], default: [] },
  hash_content: String,
});

export const DataPost = mongoose.model("posts", postSchema);
