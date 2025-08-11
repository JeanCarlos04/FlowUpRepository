import { useContextHook } from "../Hooks/useContextHook";
import Aside from "./Aside";
import Nav from "./Nav";
import { users } from "../Constants/Users";
import UsersRecommended from "./UsersRecommended";
import useWidthHook from "../Hooks/useWidthHook";
import { useParams } from "react-router-dom";
import CrearPost from "./CreatePosts";
import { myProfile } from "../Constants/MyProfile";
import { useState } from "react";
import PostComments from "./PostComments";
import Post from "./Posts";
import CreatePostInteractions from "./CreatePostInteractions";

export default function OpenPost() {
  const { handleAddLike, post, hideCreatePost } = useContextHook();
  const width = useWidthHook();
  const { id } = useParams();

  const [selectImg, setSelectImg] = useState<string | undefined>(undefined);
  const openedPost = post.find((eachPost) => eachPost._id === id);
  const openedPostArray = new Array(openedPost);
  const [inputText, setInputText] = useState("");

  const handleSelectImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setSelectImg(imgUrl);
    }
  };

  const myComment = {
    user: myProfile,
    _id: crypto.randomUUID(),
    text: inputText,
    imgs: selectImg ? [selectImg] : [],
    videoUrl: "",
    created_at: new Date(),
    likes: 0,
    commentsCount: 0,
    shares: 0,
    is_liked_by_current_user: false,
    location: "",
    tags: [],
    comments: [],
  };

  return (
    <>
      <Nav />
      <div className="HomeContentContainer">
        <Aside />
        <main className="mainSectionOpenPost">
          {openedPost && (
            <Post
              posts={openedPostArray}
              onClickLike={() => handleAddLike(openedPost?._id, false)}
            />
          )}

          <section className="addCommentContainer">
            <div className="addCommentOpenPost">
              <img className="postUserImg" src={myProfile.avatar_url} />
              <textarea
                onChange={(e) => setInputText(e.target.value)}
                className="addCommentTextarea"
                placeholder="Say what you think!"
              />
            </div>

            <CreatePostInteractions
              handleSelectImg={handleSelectImg}
              post={openedPost}
              addComment={{ post: openedPost, newComment: myComment }}
            />

            <div className="postContentContainer">
              {selectImg && (
                <div className="imgContentContainer">
                  <img className="imgContent" src={selectImg} />
                </div>
              )}
            </div>
          </section>

          <section className="postCommentsSection">
            <div className="postCommentDivisor">
              <header className="commentsHeaderTitle">
                <h1 className="commentsTitle">Comments</h1>
                <img
                  className="commentsTitleImg"
                  src="/svg/CommentsWhite.svg"
                />
              </header>
              <PostComments
                openedPost={openedPost}
                openedPostComments={openedPost?.comments}
              />
            </div>
          </section>
        </main>
        {width > 1024 ? <UsersRecommended users={users} /> : null}
        {hideCreatePost && <CrearPost />}
      </div>
    </>
  );
}
