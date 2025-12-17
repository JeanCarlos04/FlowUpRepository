import type { Post } from "../Constants/Post";
import { useContextHook } from "../Hooks/useContextHook";
import { FaRegHeart, FaRegComment, FaShare, FaHeart } from "react-icons/fa6";

type PostFunctionsBtnProps = {
  setReplyPost: React.Dispatch<React.SetStateAction<Post | null>>;
  post: Post;
  isComment: boolean | undefined;
  showModal: {
    createPost: boolean;
    createReply: boolean;
    updateProfile: boolean;
    followsModal: boolean;
  };
  setShowModal: React.Dispatch<
    React.SetStateAction<{
      createPost: boolean;
      createReply: boolean;
      updateProfile: boolean;
      followsModal: boolean;
    }>
  >;
};

export default function PostFunctionsBtn({
  setShowModal,
  post,
  isComment,
  showModal,
  setReplyPost,
}: PostFunctionsBtnProps) {
  const { addLikes, myProfile } = useContextHook();

  return (
    <div className="btnInteractionContainer">
      <button
        onClick={(e) => {
          addLikes(post._id, isComment);
          e.stopPropagation();
        }}
        className="postBtnInteractions interactionLike"
      >
        {post.likedBy.includes(myProfile!._id) ? (
          <FaHeart className="postIcons likeIcon" />
        ) : (
          <FaRegHeart className="postIcons likeIcon" />
        )}

        {post.likes}
      </button>
      <button
        onClick={(e) => {
          setShowModal({ ...showModal, createReply: true });
          setReplyPost(post);
          e.stopPropagation();
        }}
        className="postBtnInteractions interactionComment"
      >
        <FaRegComment className="postIcons commentIcon" />
        {post.comments?.length ?? post.replies?.length}
      </button>
      <button
        onClick={(e) => e.stopPropagation()}
        className="postBtnInteractions interactionShare"
      >
        <FaShare className="postIcons sharePostIcon" />
        Share
      </button>
    </div>
  );
}
