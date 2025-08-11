import type { Post } from "../Constants/Post";
import { useContextHook } from "../Hooks/useContextHook";
import AddComment from "./AddComment";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostInteractionButtons from "./PostInteractionButtons";

type PostProps = {
  posts: Post[];
  isComment?: boolean;
  parentUsername?: string;
};

export default function Post({
  posts,
  isComment = false,
  parentUsername,
}: PostProps) {
  const {
    handleAddLike,
    handleFollowUser,
    setShowAddCommentModal,
    showAddCommentModal,
    setSelectedPost,
  } = useContextHook();
  const [commentToReplie, setCommentToReplie] = useState<Post>();
  const navigate = useNavigate();

  const navigateToPost = (id: Post["_id"]) => {
    if (isComment) {
      return null;
    } else {
      navigate(`/post/${id}`);
    }
  };

  return (
    <>
      <div className="postContainerDiv">
        {posts.map((post) => {
          return (
            <article
              onClick={() => {
                navigateToPost(post._id);
                setSelectedPost(post);
              }}
              key={post._id}
              className="postContainer"
            >
              <header className="headerPostContainer">
                <div className="postUserInfoDiv">
                  <img
                    alt="User photo"
                    src={post.user.avatar_url}
                    className="postUserImg"
                  />
                  <div className="divNameInfo">
                    <h1 className="userUserName">{post.user.user_alias}</h1>
                    <h2 className="userTitleH1">@{post.user.user_name}</h2>
                  </div>
                  <h2 className="postCreatedAt">
                    {post.created_at
                      ? new Date(post.created_at).toLocaleString()
                      : "Fecha no disponible"}
                  </h2>
                  {parentUsername && (
                    <h3 className="postRepliesH3">
                      replying to{" "}
                      <span className="repliedUsername">@{parentUsername}</span>
                    </h3>
                  )}
                </div>

                <div>
                  <button
                    onClick={(e) => {
                      handleFollowUser(post._id, isComment);
                      e.stopPropagation();
                    }}
                    className={
                      post.user.is_following ? "followingBtn" : `followBtn`
                    }
                  >
                    {post.user.is_following ? "Following" : "+ Follow"}
                  </button>
                </div>
              </header>

              <div className="postContentContainer">
                <p className="contentParapragh">{post.text}</p>
                {post.imgs?.map((img) => {
                  return (
                    <div key={img} className="postImgContainer">
                      <img
                        alt="Img post content"
                        className="postContentImg"
                        src={img}
                      />
                      ;
                    </div>
                  );
                })}
              </div>

              <PostInteractionButtons
                isReply={false}
                post={post}
                onClickLike={() => handleAddLike(post._id, isComment)}
                setCommentToReplie={() => setCommentToReplie(post)}
                setShowAddCommentModal={() => setShowAddCommentModal(true)}
                isComment={false}
              />
            </article>
          );
        })}
      </div>

      {showAddCommentModal && commentToReplie && (
        <AddComment postReplied={commentToReplie} />
      )}
    </>
  );
}
