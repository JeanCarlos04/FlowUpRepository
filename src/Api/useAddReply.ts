import { useContextHook } from "../Hooks/useContextHook";
import type { CommentType } from "../Contexts/MainContext";

export default function useAddReply() {
  const { setPost } = useContextHook();

  async function addReplyToCommentOnServer(
    postId: string,
    commentId: string,
    newReply: CommentType
  ): Promise<void> {
    try {
      const response = await fetch(
        `http://localhost:3001/api/posts/${postId}/comments/${commentId}/replies`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newReply),
        }
      );

      if (!response.ok) {
        throw new Error("Error al agregar reply");
      }

      const updatedPost = await response.json();

      setPost((prevPosts) =>
        prevPosts.map((post) =>
          post._id === updatedPost._id ? updatedPost : post
        )
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  return { addReplyToCommentOnServer };
}
