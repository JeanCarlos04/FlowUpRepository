import { useState } from "react";
import type { Post } from "../Constants/Post";

type PostInteractionButtonsProps = {
  post: Post;
  onClickLike: (
    postId: Post["_id"],
    isComment: boolean,
    commentId?: string,
    replyId?: string
  ) => void;
  setCommentToReplie: (post: Post) => void;
  setShowAddCommentModal: React.Dispatch<React.SetStateAction<boolean>>;
  isComment: boolean;
  isReply?: boolean;
};

export default function PostInteractionButtons({
  post,
  onClickLike,
  setCommentToReplie,
  setShowAddCommentModal,
  isComment,
  isReply,
}: PostInteractionButtonsProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <div className="btnInteractionContainer">
        <button
          onClick={(e) => {
            onClickLike(post._id, isComment);
            e.stopPropagation();
          }}
          className="postBtnInteractions"
        >
          <img
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            alt="Like icon"
            className="LikeIcon"
            src={`${isHovered ? "/svg/UnlikedVoid.svg" : "/svg/Unliked.svg"} `}
          />
          {post.likes}
        </button>
        <button
          onClick={(e) => {
            setCommentToReplie(post);
            setShowAddCommentModal(true);
            e.stopPropagation();
          }}
          className="postBtnInteractions"
        >
          <img
            alt="Comment icon"
            className="postInteractionsIcon"
            src="/svg/Comment.svg"
          />
          {isReply ? post.replies?.length ?? 0 : post.comments?.length ?? 0}
        </button>
        <button
          onClick={(e) => e.stopPropagation()}
          className="postBtnInteractions"
        >
          <img
            alt="Share icon"
            className="postInteractionsIcon"
            src="/svg/ShareIcon.svg"
          />{" "}
          Share
        </button>
      </div>
    </>
  );
}
