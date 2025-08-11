import BlueButton from "./BlueButton";
import { useContextHook } from "../Hooks/useContextHook";
import type { Post } from "../Constants/Post";
import type { CommentType } from "../Contexts/MainContext";

type CreatePostInteractionsProps = {
  handleSelectImg: (e: React.ChangeEvent<HTMLInputElement>) => void;
  post?: Post;
  addComment: {
    post: Post;
    newComment: CommentType;
  };
};

export default function CreatePostInteractions({
  handleSelectImg,
  addComment,
}: CreatePostInteractionsProps) {
  const { handleAddComment } = useContextHook();

  return (
    <>
      <div className="OpenPostBtnActions">
        <div className="containerBtnActions">
          <input
            onChange={handleSelectImg}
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
          onClick={() =>
            handleAddComment(addComment.post?._id, addComment.newComment)
          }
          text="Reply"
          textSize="16px"
          buttonWidth="80px"
          buttonHeight="33px"
        />
      </div>
    </>
  );
}
