import { useState } from "react";
import type { Post } from "../Constants/Post";
import Posts from "./Posts";

interface Props {
  replies: Post[] | undefined;
}

export default function ShowCommentsReply({ replies }: Props) {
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
            parentUsername={replies[0]?.user.user_name}
            posts={replies}
            isComment={true}
          />
        </div>
      )}
    </div>
  );
}
