import type { CommentType } from "../Contexts/MainContext";
import { useContextHook } from "../Hooks/useContextHook";

export default function useAddComment() {
  const { setPost } = useContextHook();

  async function addCommentToPostOnServer(
    postId: string,
    newComment: CommentType
  ): Promise<void> {
    try {
      const response = await fetch(
        `http://localhost:3001/api/posts/${postId}/comments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newComment),
        }
      );

      if (!response.ok) {
        throw new Error("Error al agregar comentario");
      }

      const updatedPost = await response.json();

      setPost((prevPosts) =>
        prevPosts.map((post) =>
          post._id === updatedPost._id ? updatedPost : post
        )
      );

      // Opcional: Si quieres que retorne el post actualizado, descomenta:
      // return updatedPost;
    } catch (error) {
      console.error(error);
      throw error; // para que el componente que lo use pueda manejarlo
    }
  }

  return { addCommentToPostOnServer };
}
