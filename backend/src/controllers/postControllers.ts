import path from "path";
import { commentsModel, postModel } from "../models/PostSchema.ts";
import UserSchema from "../models/UserSchema.ts";

export const getAllPost = async (req, res) => {
  const posts = await postModel
    .find()
    .populate("user", "username user_alias avatar_url")
    .populate({
      path: "comments",
      populate: [
        { path: "user", select: "username user_alias avatar_url" },
        {
          path: "replies",
          populate: { path: "user", select: "username user_alias avatar_url" },
        },
      ],
    });

  res.json(posts);
};

export const getUsersPost = async (req, res) => {
  const { userId } = req.params;

  const userPost = await postModel.find({ user: userId }).populate("user");
  if (!userPost) return res.status(404).json({ message: "User not found" });

  res.json(userPost);
};

export const getUserComments = async (req, res) => {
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

export const getUserLikes = async (req, res) => {
  const { userId } = req.params;

  const foundedUser = await UserSchema.findById(userId).populate({
    path: "likes",
    populate: { path: "user", select: "username user_alias avatar_url" },
  });
  if (!foundedUser) return res.status(404).json({ message: "User not found" });
  res.json(foundedUser.likes);
};

export const getPostComments = async (req, res) => {
  const { postId } = req.params;

  const foundedPost = await postModel.findById(postId).populate({
    path: "comments",
    populate: [
      { path: "user" },
      {
        path: "replies",
        populate: [
          { path: "user" },
          { path: "replyingTo", populate: { path: "user" } },
        ],
      },
      { path: "replyingTo", populate: { path: "user" } },
    ],
  });

  if (!foundedPost) return res.status(404).json({ message: "Post not found" });

  res.json(foundedPost);
};

export const getFollowingPost = async (req, res) => {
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

export const createPost = async (req, res) => {
  const { user, text, imgs, video_url, tags } = req.body;

  try {
    const postUser = await UserSchema.findById(user);
    if (!postUser) return res.status(404).json({ message: "User not found" });

    const newPost = await postModel.create({
      user,
      text,
      imgs,
      video_url,
      tags,
    });

    const getPost = await postModel.find({ user });

    postUser.post_count = getPost.length;
    await postUser.save();
    res.json(newPost);
  } catch (err) {
    console.log(err);
  }
};

// export const getPostReplies = async (req, res) => {
//   const { postId } = req.params;

//   const foundedComment = await commentsModel.findById(postId).populate({
//     path: "replies",
//     populate: [
//       { path: "user" },
//       { path: "replies", populate: { path: "user" } },
//     ],
//   });

//   if (!foundedComment)
//     return res.status(404).json({ message: "Comment not found" });

//   res.json(foundedComment.replies);
// };
