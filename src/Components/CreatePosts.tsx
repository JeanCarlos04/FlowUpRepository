import { useContextHook } from "../Hooks/useContextHook";
import { useForm } from "react-hook-form";
import BlueButton from "./BlueButton";
import CloseModalBtn from "./CloseModal";
import socket from "../config/socket.io";
import { useEffect } from "react";

type FormType = {
  text: string;
  imgs: FileList;
};

export default function CrearPost() {
  const { setPost, myProfile, setActiveModal, activeModal } = useContextHook();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<FormType>();

  useEffect(() => {
    socket.on("createdPost", (newPost) => {
      setPost((prev) => [...prev, newPost]);
    });

    return () => {
      socket.off("createdPost");
    };
  }, []);

  const handleOnSubmit = handleSubmit(async (data) => {
    const { text, imgs } = data;

    const formData = new FormData();

    formData.append("text", text);
    if (imgs && imgs.length > 0) {
      formData.append("imgs", imgs[0]);
    }

    await fetch(`http://localhost:3000/post/create/${myProfile?._id}`, {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    // const dataPost = await res.json();
    // setPost((prev) => [...prev, dataPost]);

    reset();
  });

  return (
    <div className="createPostOverlay">
      <section className="createPostSection">
        <form className="createPostForm" onSubmit={handleOnSubmit}>
          <CloseModalBtn
            setShowModal={setActiveModal}
            showModal={activeModal}
          />
          <div className="createPostDivHeader">
            <img
              className="createPostMyUser"
              src={`http://localhost:3000/uploads/${myProfile?.avatar_url}`}
            />

            <BlueButton
              paddingInline="15px"
              buttonHeight="28px"
              buttonWidth="100px"
              text="Post"
              img="/svg/PlumaWhite.svg"
              textSize="18px"
              imgSize="20px"
            />
          </div>
          <div>
            {errors.text && (
              <span style={{ color: "red" }}>{errors.text.message}</span>
            )}
            <textarea
              rows={5}
              maxLength={250}
              className="textAreaContent"
              {...register("text", {
                required: { value: true, message: "Este campo es obligatorio" },
              })}
              placeholder="Share something!"
            />
          </div>

          <input
            style={{ display: "none" }}
            id="inputFile"
            className="createPostInputImgs"
            {...register("imgs")}
            type="file"
            accept="image/*"
          />
          {errors.imgs && (
            <span style={{ color: "red" }}>{errors.imgs?.message}</span>
          )}
          <div className="createPostBtnContainer">
            <div className="createPostBtnInteractions">
              <label className="labelInputImg" htmlFor="inputFile">
                <img className="createPostIcons" src="/svg/ImageGray.svg" />
              </label>
              <label className="labelInputImg">
                <img className="createPostIcons" src="/svg/EmojiGray.svg" />
              </label>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
