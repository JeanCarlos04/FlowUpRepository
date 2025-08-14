import { useState } from "react";
import type { Post } from "../Constants/Post";
import Posts from "./Posts";

type ShowCommentsReplyProps = {
  mainPost: Post["_id"];
  replies: Post[] | undefined;
  commentId: string; // <--- agregar aquí el id del comentario padre
};

export default function ShowCommentsReply({
  replies,
  commentId,
  mainPost,
}: ShowCommentsReplyProps) {
  const [showReplies, setShowReplies] = useState(false);

  if (!replies || replies.length === 0) return null;

  return (
    <div className="pl-4 text-sm text-gray-500">
      {!showReplies ? (
        <button
          onClick={() => setShowReplies(true)}
          className="ShowCommentsBtn"
        >
          Mostrar {replies.length}{" "}
          {replies.length === 1 ? "respuesta" : "respuestas"}
        </button>
      ) : (
        <div>
          <Posts
            mainPost={mainPost}
            parentUsername={replies[0]?.user.user_name}
            posts={replies}
            isComment={true}
            commentId={commentId}
          />
        </div>
      )}
    </div>
  );
}
