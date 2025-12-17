import { postModel, commentsModel } from "../models/PostSchema.ts";
import UserSchema from "../models/UserSchema.ts";
import NotificationsSchema from "../models/NotificationsSchema.ts";
import express from "express";
import { replieModel } from "../models/PostSchema.ts";
import { io } from "../../app.ts";
import mongoose from "mongoose";

type Request = express.Request;
type Response = express.Response;

export const postLikesFunction = async (req: Request, res: Response) => {
  const { postId } = req.params;
  const { userId } = req.body;

  const postObjectId = new mongoose.Types.ObjectId(postId);

  try {
    const foundedUser = await UserSchema.findById(userId);
    if (!foundedUser) return res.status(404).json({ mesage: "User not found" });

    const post = await postModel.findByIdAndUpdate(postId);
    if (!post) return res.status(404).json({ mesage: "Post not found" });

    const userPost = await UserSchema.findById(post.user._id);
    if (!userPost) return res.status(404).json({ mesage: "User not found" });

    const hasLiked = post.likedBy.includes(userId);

    if (hasLiked) {
      post.likedBy = post.likedBy.filter(
        (u) => u.toString() !== userId.toString()
      );
      foundedUser.likes = foundedUser.likes.filter((like) => {
        like._id.toString() !== postId.toString();
      });
    } else {
      post.likedBy.push(userId);
      foundedUser.likes.push(postObjectId);

      if (post.user._id.toString() === userId.toString()) {
      } else {
        const addNotification = await NotificationsSchema.create({
          toUser: post.user._id,
          sender: userId,
          message: `${foundedUser.username} has liked one of your post`,
          type: "like",
          post: postId,
        });

        userPost.notifications.push(addNotification._id);
        await userPost.save();
      }
    }

    post.likes = post.likedBy.length;
    await post.save();
    await foundedUser.save();
    res.json(post);
  } catch (err) {
    console.log(err);
  }
};

export const commentLikeFunction = async (req: Request, res: Response) => {
  const { commentId } = req.params;
  const { userId } = req.body;

  const foundedUser = await UserSchema.findById(userId);
  if (!foundedUser) return res.status(404).json({ message: "User not found" });

  const comment = await commentsModel.findById(commentId);
  if (!comment) return res.status(404).json({ message: "Comment not found" });

  const hasLiked = comment?.likedBy.includes(userId);

  if (hasLiked) {
    comment.likedBy = comment.likedBy.filter(
      (u) => u._id.toString() !== userId.toString()
    );
  } else {
    comment.likedBy.push(userId);
  }

  comment.likes = comment.likedBy.length;
  await comment.save();
  res.json(comment);
};

export const createComment = async (req: Request, res: Response) => {
  const { postId } = req.params;
  const { user, text, video_url, tags } = req.body;

  try {
    const newComment = await commentsModel.create({
      user: user,
      text: text,
      imgs: req.file?.originalname,
      video_url,
      tags,
    });

    const userPost = await postModel.findById(postId).populate("user");
    const otherUser = await UserSchema.findById(userPost?.user._id);
    const myUser = await UserSchema.findById(user);

    io.emit(
      "createdComment",
      await newComment.populate({
        path: "user",
        select: "username user_alias avatar_url",
      })
    );

    await postModel.findByIdAndUpdate(
      postId,
      { $push: { comments: newComment._id } },
      {
        new: true,
      }
    );

    if (userPost?.user._id.toString() === myUser?._id.toString()) {
    } else {
      const addNotification = await NotificationsSchema.create({
        toUser: userPost?.user._id,
        sender: myUser?._id,
        message: `${myUser?.username} has comment one of your posts`,
        type: "comment",
        post: postId,
      });

      otherUser?.notifications.push(addNotification._id);
      await otherUser?.save();
      res.json(newComment);
    }
  } catch (err) {
    console.log(err);
  }
};

export const createReplie = async (req: Request, res: Response) => {
  const { commentId } = req.params;
  const { user, text, video_url, tags, postReplied } = req.body;

  const newReplie = await replieModel.create({
    user,
    text,
    imgs: req.file?.originalname,
    video_url,
    tags,
    replyingTo: postReplied,
  });

  io.emit(
    "createdReply",
    await newReplie.populate([
      { path: "user", select: "username user_alias avatar_url" },
      {
        path: "replyingTo",
        populate: { path: "user", select: "username" },
      },
    ])
  );

  postReplied === commentId
    ? null
    : await commentsModel.findByIdAndUpdate(
        postReplied,
        { $push: { replies: newReplie._id } },
        { new: true }
      );

  await commentsModel.findByIdAndUpdate(
    commentId,
    { $push: { replies: newReplie._id } },
    { new: true }
  );

  res.json(newReplie);
};
