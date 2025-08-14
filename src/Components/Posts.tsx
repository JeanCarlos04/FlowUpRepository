import type { Post } from "../Constants/Post";
import { useContextHook } from "../Hooks/useContextHook";
import AddComment from "./AddComment";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostInteractionButtons from "./PostInteractionButtons";
import { Link } from "react-router-dom";

type PostProps = {
  mainPost?: Post["_id"];
  posts: Post[];
  isComment?: boolean;
  parentUsername?: string;
  commentId?: string;
};

export default function Post({
  mainPost,
  posts,
  isComment = false,
  parentUsername,
  commentId,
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

  // Función para obtener avatar local o backend
  const getLocalAvatar = (userId: string, defaultUrl: string) => {
    const localAvatar = localStorage.getItem(`userAvatar_${userId}`);
    return localAvatar || defaultUrl || "/imgs/UsuarioNulo.webp";
  };

  // Función para encontrar el comentario padre dado repliedCommentID
  const findParentComment = (repliedCommentID: string | undefined) => {
    if (!repliedCommentID) return null;
    // Buscar en todos los posts y sus comentarios el comentario con ese ID
    for (const post of posts) {
      if (post._id === repliedCommentID) return post; // en caso de que sea post (no muy común)
      if (post.comments) {
        for (const comment of post.comments) {
          if (comment._id === repliedCommentID) return comment;
          // También podrías buscar en replies si tienes anidamiento
          if (comment.replies) {
            for (const reply of comment.replies) {
              if (reply._id === repliedCommentID) return reply;
            }
          }
        }
      }
    }
    return null;
  };

  return (
    <>
      <div className="postContainerDiv">
        {posts.map((post) => {
          const parentComment = findParentComment(post.repliedCommentID);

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
                    src={getLocalAvatar(post.user.id, post.user.avatar_url)}
                    className="postUserImg"
                  />
                  <div className="divNameInfo">
                    <Link
                      style={{ zIndex: "800" }}
                      to={`/profile/${post.user.id}`}
                    >
                      <h1 className="userUserName">{post?.user.user_alias}</h1>
                    </Link>
                    <h2 className="userTitleH1">@{post?.user.user_name}</h2>
                  </div>
                  <h2 className="postCreatedAt">
                    {post.created_at
                      ? new Date(post.created_at).toLocaleString()
                      : "Fecha no disponible"}
                  </h2>

                  {post.replyingTo && (
                    <p className="replyingToText">
                      Replying to{" "}
                      <strong className="repliedUser">
                        @{post.replyingTo}
                      </strong>
                    </p>
                  )}
                  {parentComment && (
                    <blockquote className="parentCommentPreview">
                      <p>{parentComment.text}</p>
                    </blockquote>
                  )}
                </div>

                <div>
                  <button
                    onClick={(e) => {
                      handleFollowUser(post.user.id, !post.user.is_following);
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
                    </div>
                  );
                })}
              </div>

              <PostInteractionButtons
                isReply={false}
                post={post}
                onClickLike={() =>
                  handleAddLike(
                    mainPost ?? post._id,
                    isComment,
                    commentId,
                    post._id
                  )
                }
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
