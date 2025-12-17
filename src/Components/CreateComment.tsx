import type { Post } from "../Constants/Post";
import BlueButton from "./BlueButton";
import { useEffect, useRef } from "react";
import CloseModalBtn from "./CloseModal";
import { useContextHook } from "../Hooks/useContextHook";
import { useForm } from "react-hook-form";
import socket from "../config/socket.io";

type CreateComment = {
  postReplied: Post | null;
  isComment: boolean | undefined;
  parentPost?: Post["_id"];
};

export default function CreateComment({
  postReplied,
  isComment,
}: CreateComment) {
  const textarea = useRef<HTMLTextAreaElement>(null);
  const { register, handleSubmit, watch, reset } = useForm();
  const { setActiveModal, activeModal, myProfile, setComments, setReplies } =
    useContextHook();

  useEffect(() => {
    socket.on("createdComment", (newComment: Post) => {
      setComments((prev) => [...prev, newComment]);
    });

    socket.on("createdReply", (newReply: Post) => {
      setReplies((prev) => [...prev, newReply]);
    });

    return () => {
      socket.off("createdComment");
      socket.off("createdReply");
    };
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    const { text, imgs } = data;

    if (!myProfile || !postReplied) return null;

    if (isComment) {
      const formData = new FormData();
      formData.append("imgs", imgs[0]);
      formData.append("text", text);
      formData.append("user", myProfile?._id);
      formData.append("postReplied", postReplied?._id);

      await fetch(`http://localhost:3000/createReplie/${postReplied?._id}`, {
        method: "POST",
        body: formData,
      });
    } else {
      const formData = new FormData();
      formData.append("imgs", imgs[0]);
      formData.append("text", text);
      formData.append("user", myProfile?._id);

      await fetch(`http://localhost:3000/createComment/${postReplied?._id}`, {
        method: "POST",
        body: formData,
      });
    }

    reset();
  });

  useEffect(() => {
    textarea.current?.focus();
  }, [postReplied]);

  if (!postReplied) {
    return null;
  }

  const selectedImgs = watch("imgs");

  return (
    <>
      <div className="modalLayout">
        <section
          onClick={(e) => e.stopPropagation()}
          className="addCommentSection"
        >
          <CloseModalBtn
            setShowModal={setActiveModal}
            showModal={activeModal}
          />
          <article className="postRepliedArticle">
            <header className="headerPostContainer">
              <div className="postUserInfoDiv">
                <img
                  alt="User photo"
                  src={`http://localhost:3000/uploads/${postReplied.user.avatar_url}`}
                  className="postUserImg"
                />
                <div className="divNameInfo">
                  <h1 className="userUserName">
                    {postReplied.user.user_alias}
                  </h1>
                  <h1 style={{ color: "gray" }} className="userUserName">
                    @{postReplied.user.username}
                  </h1>
                </div>
              </div>
            </header>
            <p className="postRepliedText">{postReplied.text}</p>
          </article>

          <form onSubmit={onSubmit} className="replyContainer">
            <div className="textareaContainer">
              <img
                className="postUserImg"
                src={`http://localhost:3000/uploads/${myProfile?.avatar_url}`}
              />
              {/* {errors.commentText && <span>{errors.commentText.message}</span>} */}
              <textarea
                {...register("text", {
                  required: "Este campo es obligatorio",
                })}
                className="addCommentTextarea"
                placeholder="Type your reply"
              />
            </div>

            <div className="postContentContainer">
              {selectedImgs?.length > 0 && (
                <div className="imgContentContainer">
                  <img
                    className="imgContent"
                    src={URL.createObjectURL(selectedImgs[0])}
                  />
                </div>
              )}
            </div>

            <div className="btnActionsDivisor">
              <div className="btnActionsContainer">
                <input
                  type="file"
                  id="imgInput"
                  {...register("imgs")}
                  style={{ display: "none" }}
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
      </div>
    </>
  );
}
