import type { Post } from "../Constants/Post";
import { useContextHook } from "../Hooks/useContextHook";
import AddComment from "./AddComment";
import { useState } from "react";
import PostInteractionButtons from "./PostInteractionButtons";
import ShowCommentsReply from "./ShowCommentsReply";

type PostCommentsProps = {
  openedPostComments: Post["comments"];
  openedPost?: Post;
};

export default function PostComments({
  openedPostComments,
  openedPost,
}: PostCommentsProps) {
  const {
    handleAddLike,
    handleFollowUser,
    setShowAddCommentModal,
    showAddCommentModal,
    setSelectedPost,
    getAvatar,
  } = useContextHook();
  const [commentToReplie, setCommentToReplie] = useState<Post>();

  if (!openedPostComments || openedPostComments.length === 0)
    return <p>No hay comentarios.</p>;

  console.log(openedPostComments);

  return (
    <>
      {openedPostComments && (
        <div className="postContainerDiv">
          {openedPostComments.map((comment) => {
            return (
              <article
                onClick={() => {
                  setSelectedPost(comment);
                }}
                key={comment._id}
                className="postContainer"
              >
                <header className="headerPostContainer">
                  <div className="postUserInfoDiv">
                    <img
                      alt="User photo"
                      src={getAvatar(comment._id)}
                      className="postUserImg"
                    />
                    <div className="divNameInfo">
                      <h1 className="userUserName">
                        {comment.user.user_alias}
                      </h1>
                      <h2 className="userTitleH1">@{comment.user.user_name}</h2>
                    </div>
                    <h2 className="postCreatedAt">
                      {comment.created_at
                        ? new Date(comment.created_at).toLocaleString()
                        : ""}
                    </h2>
                  </div>

                  <div>
                    <button
                      onClick={(e) => {
                        handleFollowUser(comment.user.id, !comment.user.id);
                        e.stopPropagation();
                      }}
                      className={
                        comment.user.is_following ? "followingBtn" : `followBtn`
                      }
                    >
                      {comment.user.is_following ? "Following" : "+ Follow"}
                    </button>
                  </div>
                </header>

                <div className="postContentContainer">
                  <p className="contentParapragh">{comment.text}</p>
                  {comment.imgs?.map((img) => {
                    return (
                      <div key={img} className="postImgContainer">
                        <img
                          alt="Img post content"
                          className="postContentImg"
                          src={img}
                        />
                      </div>
                    );
                  })}
                </div>

                <PostInteractionButtons
                  isReply={true}
                  post={comment}
                  onClickLike={() =>
                    handleAddLike(openedPost?._id, true, comment._id)
                  }
                  setCommentToReplie={() => setCommentToReplie(comment)}
                  setShowAddCommentModal={() => setShowAddCommentModal(true)}
                  isComment={true}
                />

                <ShowCommentsReply
                  mainPost={openedPost?._id}
                  replies={comment.replies}
                  commentId={comment._id}
                />
              </article>
            );
          })}
        </div>
      )}

      {showAddCommentModal && commentToReplie && (
        <AddComment
          parentPostID={openedPost?._id || null}
          postReplied={commentToReplie}
          isComment={true}
        />
      )}
    </>
  );
}
