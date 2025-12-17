import { useEffect } from "react";
import type { Post } from "../Constants/Post";
import Posts from "./Posts";
import { useContextHook } from "../Hooks/useContextHook";

type CommentRepliesProps = {
  post: Post;
  replies: Post[];
  isComment?: boolean;
  showReplies: { isOpen: boolean; commentId: string };
};

export default function CommentReplies({

  showReplies,
  post,
}: CommentRepliesProps) {
  const repliesId = post._id === showReplies.commentId;
  const { setReplies, replies } = useContextHook();

  const getReplies = async () => {
    const res = await fetch(
      `http://localhost:3000/replies/get/${showReplies.commentId}`
    );
    const replies = await res.json();
    setReplies(replies);
  };

  useEffect(() => {
    if (!showReplies.commentId) return;

    getReplies();
  }, [showReplies.commentId]);

  return (
    <>
      {showReplies.isOpen && repliesId && replies.length > 0 && (
        <Posts
          posts={replies}
          isReplie={true}
          openShowReplies={false}
        />
      )}
    </>
  );
}
