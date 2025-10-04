import Nav from "./Nav";
import Aside from "./Aside";
import Posts from "./Posts";
import { useContextHook } from "../Hooks/useContextHook";
import UsersRecommended from "./UsersRecommended";
import useWidthHook from "../Hooks/useWidthHook";
import CrearPost from "./CreatePosts";
import { useState } from "react";
import { useParams } from "react-router-dom";
import BlueButton from "./BlueButton";
import PostComments from "./PostComments";
import { FaCommentDots } from "react-icons/fa6";
import EmpyMessage from "./EmptyMessage";
import { FaCommentSlash } from "react-icons/fa6";

export default function OpenPost() {
  const { postId } = useParams();
  const { activeModal, myProfile, post } = useContextHook();
  const [inputText, setInputText] = useState("");
  const width = useWidthHook();

  const openedPostData = post.find((posts) => posts._id === postId);
  const openedPostDataArray = openedPostData ? [openedPostData] : [];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch(`http://localhost:3000/createComment/${postId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: myProfile, text: inputText }),
    });

    await res.json();

    setInputText("");
  };

  return (
    <>
      <Nav />
      <div className="HomeContentContainer">
        <Aside />
        <main className="mainSectionOpenPost">
          <Posts posts={openedPostDataArray} />

          <section className="addCommentContainer">
            <form onSubmit={handleSubmit} className="addCommentOpenPost">
              <div className="divImgTextareaContainer">
                <img
                  className="postUserImg"
                  src={`http://localhost:3000${myProfile?.avatar_url}`}
                />
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="addCommentTextarea"
                  placeholder="Say what you think!"
                />
              </div>
              <div className="btnActionsDivisor">
                <div className="btnActionsContainer">
                  <input
                    className="createPostInputImgs"
                    type="file"
                    style={{ display: "none" }}
                    id="imgInput"
                  />
                  <label className="labelInputImg" htmlFor="imgInput">
                    <img className="createPostIcons" src="/svg/ImageGray.svg" />
                  </label>
                  <label className="labelInputImg">
                    <img className="createPostIcons" src="/svg/EmojiGray.svg" />
                  </label>
                </div>
                <BlueButton
                  text="Reply"
                  textSize="16px"
                  buttonWidth="80px"
                  buttonHeight="33px"
                />
              </div>
            </form>
          </section>

          <section className="postCommentsSection">
            <div className="postCommentDivisor">
              <header className="commentsHeaderTitle">
                <h1 className="commentsTitle">Comments</h1>
                <FaCommentDots className="commentsTitleImg" />
              </header>
              {openedPostData!.comments.length > 0 ? (
                <PostComments parentPost={openedPostData?._id} />
              ) : (
                <EmpyMessage
                  Icon={FaCommentSlash}
                  message="Be the first person in comment"
                />
              )}
            </div>
          </section>
        </main>
        {width > 1024 ? <UsersRecommended /> : null}
        {activeModal.createPost && <CrearPost />}
      </div>
    </>
  );
}
