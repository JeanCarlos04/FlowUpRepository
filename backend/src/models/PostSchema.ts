import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    imgs: { type: [String], default: [] },
    video_url: { type: [String], default: [] },
    likedBy: [
      { type: mongoose.Schema.Types.ObjectId, ref: "comments", default: [] },
    ],
    likes: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    is_liked_by_current_user: { type: Boolean, default: false },
    location: { type: String, default: "No especified" },
    tags: { type: [String], default: [] },
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "comments",
      },
    ],
  },
  { timestamps: true }
);

const CommentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    imgs: { type: [String], default: [] },
    video_url: { type: [String], default: [] },
    likedBy: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Users", default: [] },
    ],
    replyingTo: { type: mongoose.Schema.Types.ObjectId, ref: "comments" },
    shares: { type: Number, default: 0 },
    is_liked_by_current_user: { type: Boolean, default: false },
    likes: { type: Number, default: 0 },
    location: { type: String, default: "No especified" },
    tags: { type: [String], default: [] },
    is_following: { type: Boolean, default: false },
    replies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "replies",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ReplieSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    imgs: { type: [String], default: [] },
    video_url: { type: [String], default: [] },
    likedBy: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Users", default: [] },
    ],
    replyingTo: { type: mongoose.Schema.Types.ObjectId, ref: "comments" },
    shares: { type: Number, default: 0 },
    is_liked_by_current_user: { type: Boolean, default: false },
    likes: { type: Number, default: 0 },
    location: { type: String, default: "No especified" },
    tags: { type: [String], default: [] },
    is_following: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

export const commentsModel = mongoose.model("comments", CommentSchema);
export const postModel = mongoose.model("posts", postSchema);
export const replieModel = mongoose.model("replies", ReplieSchema);
