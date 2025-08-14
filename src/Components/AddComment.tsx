import type { Post } from "../Constants/Post";
import BlueButton from "./BlueButton";
import { useEffect, useRef, useState } from "react";
import { useContextHook } from "../Hooks/useContextHook";
import CloseModalBtn from "./CloseModalBtn";
import { useForm } from "react-hook-form";
import useAddComment from "../Api/useAddComment";
import useAddReply from "../Api/useAddReply";

type AddCommentProps = {
  postReplied: Post;
  isComment?: boolean;
  parentPostID?: `${string}-${string}-${string}-${string}-${string}` | null;
};

// en tu componente

export default function AddComment({
  postReplied,
  parentPostID,
}: AddCommentProps) {
  const [selectImg, setSelectImg] = useState<string | null>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const {
    setShowAddCommentModal,
    showAddCommentModal,
    currentUser,
    setUserComments,
    getAvatar,
  } = useContextHook();
  const {
    register,
    handleSubmit,
    // formState: { errors },
  } = useForm();
  const { addCommentToPostOnServer } = useAddComment();
  const { addReplyToCommentOnServer } = useAddReply();

  const handleSelectImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const imgUrl = URL.createObjectURL(file);
      setSelectImg(imgUrl);
    }
  };

  const handleOnSubmit = handleSubmit(async (data) => {
    const newReply = {
      _id: crypto.randomUUID(),
      user: {
        id: currentUser._id,
        user_alias: currentUser?.user,
        user_name: currentUser?.user_name,
        avatar_url: currentUser?.avatar_url,
        is_verified: currentUser?.is_verified,
        is_following: currentUser?.is_following,
      },

      text: data.commentText,
      imgs: selectImg ? [selectImg] : [],
      video_url: [""],
      created_at: new Date().toISOString(), // mejor usar ISO string para consistencia
      likes: 0,
      shares: 0,
      is_liked_by_current_user: false,
      location: "",
      tags: [],
      replyingTo: postReplied.user.user_alias,
      repliedCommentID: postReplied._id,
    };

    try {
      if (parentPostID && postReplied._id) {
        await addReplyToCommentOnServer(
          parentPostID,
          postReplied._id,
          newReply
        );

        // Actualizamos el estado global de comentarios con el reply
        setUserComments((prevComments) => {
          return prevComments.map((comment) => {
            if (comment._id === parentPostID) {
              // Agrega el reply dentro del comment correspondiente
              return {
                ...comment,
                replies: comment.replies
                  ? [...comment.replies, newReply]
                  : [newReply],
              };
            }
            return comment;
          });
        });
      } else {
        // Es un comentario nuevo al post
        await addCommentToPostOnServer(postReplied._id, newReply);

        // Actualizamos el estado global agregando el nuevo comentario
        setUserComments((prevComments) => [...prevComments, newReply]);
      }

      setShowAddCommentModal(false);
      setSelectImg(null);
    } catch (error) {
      console.error("Error al agregar comentario o reply:", error);
    }
  });

  useEffect(() => {
    textarea.current?.focus();
  }, [postReplied]);

  return (
    <>
      <div
        onClick={() => setShowAddCommentModal(false)}
        className="modalLayout"
      >
        <section
          onClick={(e) => e.stopPropagation()}
          className="addCommentSection"
        >
          <CloseModalBtn
            setShowModal={setShowAddCommentModal}
            showModal={showAddCommentModal}
          />
          <article className="postRepliedArticle">
            <header className="headerPostContainer">
              <div className="postUserInfoDiv">
                <img
                  alt="User photo"
                  src={postReplied.user.avatar_url}
                  className="postUserImg"
                />
                <div className="divNameInfo">
                  <h1 className="userUserName">
                    {postReplied.user.user_alias}
                  </h1>
                  <h2 className="userTitleH1">@{postReplied.user.user_name}</h2>
                </div>
                <h2 className="postCreatedAt">
                  {postReplied.created_at
                    ? new Date(postReplied.created_at).toLocaleString()
                    : ""}
                </h2>
              </div>
            </header>
            <p className="postRepliedText">{postReplied.text}</p>
          </article>

          <form onSubmit={handleOnSubmit} className="replyContainer">
            <div className="textareaContainer">
              <img className="postUserImg" src={getAvatar(currentUser._id)} />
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
