import { DataPost } from "../models/PostModel";

export async function addReplyToComment(
  postId: string,
  commentId: string,
  newReply: any
) {
  const post = await DataPost.findById(postId);
  if (!post) throw new Error("Post no encontrado");

  const comment = post.comments.find((c) => c._id === commentId);
  if (!comment) throw new Error("Comentario no encontrado");

  // Suponiendo que replies siempre existe (por default en el esquema)
  comment.replies.push(newReply);

  const savedPost = await post.save();
  return savedPost;
}
