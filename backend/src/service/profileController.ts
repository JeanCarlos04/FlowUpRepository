import { Response, Request, NextFunction } from "express";
import { DataUser } from "../models/UsersModel";
import { DataPost } from "../models/PostModel";

export const getProfileData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.params.userId;

    const user = await DataUser.findById(userId)
      .select(
        "user_name avatar_url bio location banner_url followers_count following_count posts_count is_verified is_following created_at"
      )
      .lean();

    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Traer posts del usuario
    const posts = await DataPost.find({ "user.id": userId })
      .select(
        "_id text imgs video_url created_at likes shares comments usersWhoLiked"
      )
      .lean();

    // Extraer media (imagenes) de los posts del usuario
    const media = posts.flatMap((post) => post.imgs);

    // Traer TODOS los posts para buscar comentarios y likes (podrías paginar aquí si es mucho)
    const allPosts = await DataPost.find()
      .select("comments usersWhoLiked _id")
      .lean();

    // Comentarios y replies que hizo el usuario
    const userComments: any[] = [];

    for (const post of allPosts) {
      if (!post.comments) continue;

      for (const comment of post.comments) {
        if (comment.user.id === userId) {
          userComments.push({ ...comment, replyingTo: null, postId: post._id });
        }
        if (comment.replies && comment.replies.length) {
          comment.replies.forEach((reply) => {
            if (reply.user.id === userId) {
              userComments.push({
                ...reply,
                replyingTo: comment.user.user_name,
                postId: post._id,
                commentId: comment._id,
              });
            }
          });
        }
      }
    }

    // Likes dados por el usuario
    const likes: any[] = [];

    for (const post of allPosts) {
      if (post.usersWhoLiked?.includes(userId)) {
        likes.push({ type: "post", postId: post._id });
      }
      if (post.comments?.length) {
        post.comments.forEach((comment) => {
          if (comment.usersWhoLiked?.includes(userId)) {
            likes.push({
              type: "comment",
              commentId: comment._id,
              postId: post._id,
            });
          }
          if (comment.replies?.length) {
            comment.replies.forEach((reply) => {
              if (reply.usersWhoLiked?.includes(userId)) {
                likes.push({
                  type: "reply",
                  replyId: reply._id,
                  commentId: comment._id,
                  postId: post._id,
                });
              }
            });
          }
        });
      }
    }

    res.json({ user, posts, media, comments: userComments, likes });
  } catch (error) {
    next(error);
  }
};
