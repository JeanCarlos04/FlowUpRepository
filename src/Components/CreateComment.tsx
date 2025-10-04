import type { Post } from "../Constants/Post";
import BlueButton from "./BlueButton";
import { useEffect, useRef, useState } from "react";
import CloseModalBtn from "./CloseModal";
import { useForm } from "react-hook-form";
import { useContextHook } from "../Hooks/useContextHook";

type CreateComment = {
  postReplied: Post | null;
  isComment: boolean | undefined;
  parentPost?: Post["_id"];
};

export default function CreateComment({
  postReplied,
  isComment,
  parentPost,
}: CreateComment) {
  const [selectImg, setSelectImg] = useState<string | null>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const { register, handleSubmit } = useForm();
  const { setActiveModal, activeModal, myProfile } = useContextHook();

  console.log(postReplied?._id);
  console.log(parentPost);

  const onSubmit = handleSubmit(async (data) => {
    if (isComment) {
      const res = await fetch(
        `http://localhost:3000/createReplie/${parentPost ?? postReplied?._id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user: myProfile?._id,
            text: data.commentText,
            postReplied: postReplied,
          }),
        }
      );

      await res.json();
    } else {
      const res = await fetch(
        `http://localhost:3000/createComment/${postReplied?._id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user: myProfile?._id,
            text: data.commentText,
          }),
        }
      );

      await res.json();
    }
  });

  const handleSelectImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const imgUrl = URL.createObjectURL(file);
      setSelectImg(imgUrl);
    }
  };

  useEffect(() => {
    textarea.current?.focus();
  }, [postReplied]);

  if (!postReplied) {
    return <div>Comentario not found</div>;
  }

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
                  src={`http://localhost:3000${postReplied.user.avatar_url}`}
                  className="postUserImg"
                />
                <div className="divNameInfo">
                  <h1 className="userUserName">
                    {postReplied.user.user_alias}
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
                src={`http://localhost:3000${myProfile?.avatar_url}`}
              />
              {/* {errors.commentText && <span>{errors.commentText.message}</span>} */}
              <textarea
                {...register("commentText", {
                  required: "Este campo es obligatorio",
                })}
                className="addCommentTextarea"
                placeholder="Type your reply"
              />
            </div>

            <div className="postContentContainer">
              {selectImg && (
                <div className="imgContentContainer">
                  <img className="imgContent" src={selectImg} />
                </div>
              )}
            </div>

            <div className="btnActionsDivisor">
              <div className="btnActionsContainer">
                <input
                  onChange={(e) => handleSelectImg(e)}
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
      </div>
    </>
  );
}
