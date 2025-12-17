import Nav from "./Nav";
import Aside from "./Aside";
import Posts from "./Posts";
import { useContextHook } from "../Hooks/useContextHook";
import UsersRecommended from "./UsersRecommended";
import useWidthHook from "../Hooks/useWidthHook";
import CrearPost from "./CreatePosts";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BlueButton from "./BlueButton";
import PostComments from "./PostComments";
import { FaCommentDots } from "react-icons/fa6";
import EmpyMessage from "./EmptyMessage";
import { FaCommentSlash } from "react-icons/fa6";
import type { Post } from "../Constants/Post";
import { useForm } from "react-hook-form";

type FormType = {
  text: string;
  imgs: FileList;
};

export default function OpenPost() {
  const { postId } = useParams();
  const { activeModal, myProfile } = useContextHook();
  const width = useWidthHook();
  const [openedPostData, setOpenedPostData] = useState<Post>();
  const { register, handleSubmit, watch } = useForm<FormType>();

  const onSubmit = async (data: FormType) => {
    const { text, imgs } = data;

    if (!myProfile) return null;

    const formData = new FormData();
    formData.append("imgs", imgs[0]);
    formData.append("text", text);
    formData.append("user", myProfile?._id);

    const res = await fetch(`http://localhost:3000/createComment/${postId}`, {
      method: "POST",
      body: formData,
    });

    await res.json();
  };

  useEffect(() => {
    fetch(`http://localhost:3000/post/getPostById/${postId}`)
      .then((res) => res.json())
      .then((data) => setOpenedPostData(data));
  }, [postId]);

  const selectedImg = watch("imgs");

  return (
    <>
      <Nav />
      <div className="HomeContentContainer">
        <Aside />
        <main className="mainSectionOpenPost">
          <Posts posts={openedPostData ? [openedPostData] : []} />

          <section className="addCommentContainer">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="addCommentOpenPost"
            >
              <div className="divImgTextareaContainer">
                <img
                  className="postUserImg"
                  src={`http://localhost:3000/uploads/${myProfile?.avatar_url}`}
                />
                <textarea
                  {...register("text", { required: "Write a message first!" })}
                  className="addCommentTextarea"
                  placeholder="Say what you think!"
                />
              </div>
              <div className="btnActionsDivisor">
                <div className="btnActionsContainer">
                  <input
                    {...register("imgs")}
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
            {selectedImg?.length > 0 && (
              <div>
                <img
                  className="postContentImg"
                  src={URL.createObjectURL(selectedImg[0])}
                />
              </div>
            )}
          </section>

          <section className="postCommentsSection">
            <div className="postCommentDivisor">
              <header className="commentsHeaderTitle">
                <h1 className="commentsTitle">Comments</h1>
                <FaCommentDots className="commentsTitleImg" />
              </header>

              {openedPostData?.comments.length &&
              openedPostData?.comments?.length > 0 ? (
                <PostComments parentPost={postId} />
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
