import { commentsModel, postModel } from "../models/PostSchema.ts";
import UserSchema from "../models/UserSchema.ts";
import express from "express";
import { io } from "../../app.ts";
import { populate } from "dotenv";

type Request = express.Request;
type Response = express.Response;

export const getAllPost = async (req: Request, res: Response) => {
  const { search } = req.query;

  const posts = await postModel
    .find({ text: { $regex: search, $options: "i" } })
    .populate("user", "username user_alias avatar_url");

  res.json(posts);
};

export const getPostById = async (req: Request, res: Response) => {
  const { postId } = req.params;

  const foundedPost = await postModel
    .findById(postId)
    .populate([
      { path: "user", select: "username user_alias avatar_url" },
      { path: "likedBy" },
    ]);

  res.json(foundedPost);
};

export const getUsersPost = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const userPost = await postModel.find({ user: userId }).populate("user");
  if (!userPost) return res.status(404).json({ message: "User not found" });

  res.json(userPost);
};

export const getUserComments = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    const userComments = await commentsModel
      .find({ user: userId })
      .populate({
        path: "user",
        select: "username user_alias avatar_url",
      })
      .populate({
        path: "replyingTo",
        populate: {
          path: "user",
          select: "username user_alias avatar_url",
        },
      })
      .populate({
        path: "replies",
        populate: [
          {
            path: "user",
            select: "username user_alias avatar_url",
          },
          {
            path: "replyingTo",
            populate: {
              path: "user",
              select: "username user_alias avatar_url",
            },
          },
        ],
      });

    if (!userComments || userComments.length === 0) {
      return res.status(404).json({ message: "User comments not found" });
    }

    res.json(userComments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getUserLikes = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const foundedUser = await UserSchema.findById(userId).populate({
    path: "likes",
    populate: { path: "user", select: "username user_alias avatar_url" },
  });
  if (!foundedUser) return res.status(404).json({ message: "User not found" });
  res.json(foundedUser.likes);
};

export const getPostComments = async (req: Request, res: Response) => {
  const { postId } = req.params;

  const foundedPost = await postModel.findById(postId).populate({
    path: "comments",
    populate: [
      { path: "user", select: "username user_alias avatar_url" },
      {
        path: "replies",
        populate: [
          { path: "user", select: "username user_alias avatar_url" },
          {
            path: "replyingTo",
            populate: {
              path: "user",
              select: "username user_alias avatar_url",
            },
          },
        ],
      },
    ],
  });
  if (!foundedPost) return res.status(404).json({ message: "Post not found" });

  res.json(foundedPost);
};

export const getCommentsReplies = async (req: Request, res: Response) => {
  const { commentId } = req.params;

  const foundedReplies = await commentsModel.findById(commentId).populate([
    {
      path: "replies",
      populate: [
        { path: "user", select: "username user_alias avatar_url" },
        {
          path: "replyingTo",
          populate: { path: "user", select: "username" },
        },
      ],
    },
  ]);

  return res.json(foundedReplies?.replies);
};

export const getFollowingPost = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const foundedUser = await UserSchema.findById(userId);
  if (!foundedUser) return res.status(404).json({ message: "User not found" });

  const followingIds = foundedUser.following;

  const followingPosts = await postModel
    .find({
      user: { $in: followingIds },
    })
    .populate({ path: "user", select: "username avatar_url user_alias" })
    .sort({ createdAt: -1 });

  res.json(followingPosts);
};

export const createPost = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    const myUser = await UserSchema.findById(userId);
    if (!myUser) return res.status(404).json({ message: "User not found" });

    const newPost = await postModel.create({
      user: userId,
      text: req.body.text,
      imgs: req.file?.originalname,
      video_url: req.body.video_url,
      tags: req.body.tags,
    });

    const getPost = await postModel.find({ user: userId });

    io.emit(
      "createdPost",
      await newPost.populate({
        path: "user",
        select: "username user_alias avatar_url",
      })
    );

    if (req.file) myUser.media.push(req.file?.originalname);
    myUser.post_count = getPost.length;
    await myUser.save();
    res.json(newPost);
  } catch (err) {
    console.log(err);
  }
};
