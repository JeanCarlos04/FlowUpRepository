import type { Post } from "../Constants/Post";
import CreateComment from "./CreateComment";
import { useContextHook } from "../Hooks/useContextHook";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FollowButton from "./FollowButton";
import PostFunctionsBtn from "./PostFunctionsBtn";
import { useNavigate } from "react-router-dom";
import CommentReplies from "./CommentsReplies";
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";
import EmpyMessage from "./EmptyMessage";
import { FaFeatherPointed } from "react-icons/fa6";

type PostProps = {
  posts: Post[];
  isComment?: boolean;
  openShowReplies?: boolean;
  isReplie?: boolean;
};

export default function Post({
  posts,
  isComment,
  openShowReplies,
  isReplie,
}: PostProps) {
  const { myProfile, setActiveModal, activeModal } = useContextHook();
  const [replyPost, setReplyPost] = useState<Post | null>(null);
  const [showMore, setShowMore] = useState(5);
  const navigate = useNavigate();
  const [showReplies, setShowReplies] = useState({
    isOpen: false,
    commentId: "",
  });

  useEffect(() => {
    const handleShowMore = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        setShowMore((prev) => prev + 5);
      }
    };

    window.addEventListener("scroll", handleShowMore);

    return () => {
      window.removeEventListener("scroll", handleShowMore);
    };
  }, []);

  if (!myProfile) return <div>Usuario no encontrado</div>;

  const navigateToPost = (postId: Post["_id"]) => {
    navigate(`/post/${postId}`);
  };

  return (
    <>
      <div>
        {posts.length > 0 ? (
          <>
            {(isReplie ? posts : posts.slice(0, showMore)).map((post) => {
              return (
                <article
                  onClick={(e) => {
                    if (!isComment && !isReplie) {
                      navigateToPost(post._id);
                      e.stopPropagation();
                    }
                  }}
                  key={post._id}
                  className="postContainer"
                >
                  <header className="headerPostContainer">
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="postUserInfoDiv"
                    >
                      <img
                        alt="User photo"
                        src={`http://localhost:3000/uploads/${post.user.avatar_url}`}
                        className="postUserImg"
                      />
                      <Link
                        className="linkElement"
                        to={`/profile/${post.user?._id}`}
                      >
                        <div className="divNameInfo">
                          <h1 className="userUserName">
                            {post.user?.user_alias}
                          </h1>
                          <h2 className="userTitleH1">
                            @{post.user?.username}
                          </h2>
                        </div>
                      </Link>
                      <h2 className="postCreatedAt">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </h2>
                    </div>

                    <div className="divFollowButton">
                      {post.replyingTo && (
                        <p className="replyingToP">
                          replying to{" "}
                          <Link
                            className="linkElement"
                            to={`/profile/${post.replyingTo.user._id}`}
                          >
                            <span className="replyingToMention">
                              @{post.replyingTo.user?.username}
                            </span>
                          </Link>
                        </p>
                      )}
                      <div onClick={(e) => e.stopPropagation()}>
                        <FollowButton profileId={post.user?._id} />
                      </div>
                    </div>
                  </header>

                  <div
                    // onClick={(e) => e.stopPropagation()}
                    className="postContentContainer"
                  >
                    <p className="contentParapragh">{post.text}</p>

                    {post.imgs?.map((img) => {
                      return (
                        <div key={img} className="postImgContainer">
                          <img
                            alt="Img post content"
                            className="postContentImg"
                            src={`http://localhost:3000/uploads/${img}`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {!isReplie && (
                    <PostFunctionsBtn
                      isComment={isComment}
                      showModal={activeModal}
                      setShowModal={setActiveModal}
                      setReplyPost={setReplyPost}
                      post={post}
                    />
                  )}

                  {isComment && (
                    <CommentReplies
                      post={post}
                      showReplies={showReplies}
                      replies={post.replies}
                    />
                  )}
                  {openShowReplies && isComment && post.replies.length > 0 && (
                    <p
                      className="showRepliesBtn"
                      onClick={() =>
                        setShowReplies({
                          isOpen: !showReplies.isOpen,
                          commentId: post._id,
                        })
                      }
                    >
                      {showReplies.isOpen &&
                      post._id === showReplies.commentId ? (
                        <>
                          {" "}
                          Hide {post.replies.length} replies <FaAngleUp />
                        </>
                      ) : (
                        <>
                          {" "}
                          Show {post.replies.length} replies <FaAngleDown />
                        </>
                      )}
                    </p>
                  )}
                </article>
              );
            })}
          </>
        ) : (
          <div className="postEmptyMsg">
            <EmpyMessage
              Icon={FaFeatherPointed}
              message="Be the first person in post!"
            />
          </div>
        )}

        {activeModal.createReply && (
          <CreateComment isComment={isComment} postReplied={replyPost} />
        )}
      </div>
    </>
  );
}
