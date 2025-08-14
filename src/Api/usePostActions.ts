import { useContextHook } from "../Hooks/useContextHook";
import type { Post } from "../Constants/Post";

export function usePostActions() {
  const { setPost } = useContextHook();

  async function handleAddLike(
    postId: string,
    isComment: boolean,
    commentId?: string
  ) {
    try {
      const token = localStorage.getItem("token"); // o donde guardes el token

      const response = await fetch(
        `http://localhost:3001/api/posts/${postId}/like`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            commentId,
            isComment,
            increment: 1,
          }),
        }
      );
      if (!response.ok) throw new Error("Error al dar like");

      const updatedPost = await response.json();
      setPost((prev) =>
        prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function handleToggleFollow(userId: string) {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:3001/api/users/${userId}/follow`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Error al seguir/dejar de seguir");

      const { is_following } = await response.json();

      // 🔄 Recursivo para actualizar en post, comentarios y replies
      const updateFollowStatus = (post: Post): Post => {
        let updatedPost = { ...post };

        if (updatedPost.user.id === userId) {
          updatedPost = {
            ...updatedPost,
            user: {
              ...updatedPost.user,
              is_following,
            },
          };
        }

        if (updatedPost.comments) {
          updatedPost.comments = updatedPost.comments.map(updateFollowStatus);
        }
        if (updatedPost.replies) {
          updatedPost.replies = updatedPost.replies.map(updateFollowStatus);
        }

        return updatedPost;
      };

      setPost((prevPosts) => prevPosts.map(updateFollowStatus));
    } catch (error) {
      console.error(error);
    }
  }

  return { handleAddLike, handleToggleFollow };
}
