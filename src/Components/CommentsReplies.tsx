import type { Post } from "../Constants/Post";
import Posts from "./Posts";

type CommentRepliesProps = {
  post: Post;
  replies: Post[];
  isComment?: boolean;
  showReplies: { isOpen: boolean; commentId: string };
};

export default function CommentReplies({
  replies,
  isComment,
  showReplies,
  post,
}: CommentRepliesProps) {
  const repliesId = post._id === showReplies.commentId;

  console.log(showReplies.commentId);

  return (
    <>
      {showReplies.isOpen && repliesId && replies.length > 0 && (
        <Posts
          commentId={showReplies.commentId}
          posts={replies}
          isComment={isComment}
          openShowReplies={false}
        />
      )}
    </>
  );
}
