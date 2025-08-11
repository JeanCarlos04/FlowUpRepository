import { useContextHook } from "../Hooks/useContextHook";
import type { Post } from "../Constants/Post";

export default function usePostApi() {
  const { handleNewPosts } = useContextHook();

  async function createPostOnServer(newPostData: Omit<Post, "id">) {
    try {
      const response = await fetch("http://localhost:3001/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPostData),
      });
      if (!response.ok) {
        const errorBody = await response.text();
        console.error("Error response body:", errorBody);
        throw new Error(
          `Error al crear post: ${response.status} ${response.statusText}`
        );
      }

      const savedPost = await response.json();
      handleNewPosts(savedPost);
    } catch (error) {
      console.error("Error creando post:", error);
    }
  }

  return { createPostOnServer };
}
