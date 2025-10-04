import { useContextHook } from "../Hooks/useContextHook";
import { useForm } from "react-hook-form";
import BlueButton from "./BlueButton";
import { useEffect, useState } from "react";
import CloseModalBtn from "./CloseModal";

type FormType = {
  text: string;
  imgs: FileList;
};

export default function CrearPost() {
  const [contentImage, setContentImage] = useState<string | null>(null);

  const { setPost, token, myProfile, setActiveModal, activeModal } =
    useContextHook();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    watch,
  } = useForm<FormType>();
  const imgs = watch("imgs");

  useEffect(() => {
    if (imgs && imgs.length > 0) {
      const imgURL = URL.createObjectURL(imgs[0]);
      setContentImage(imgURL);
    }
  }, [imgs]);

  const handleOnSubmit = handleSubmit(async (data) => {
    const res = await fetch("http://localhost:3000/createPost", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ user: myProfile?._id, text: data.text }),
    });

    const dataPost = await res.json();
    setPost((prev) => [...prev, dataPost]);

    if (data.imgs.length > 0) {
      const image = data.imgs[0];
      const imageLoaded = URL.createObjectURL(image);
      console.log(imageLoaded);
    }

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
              src={`http://localhost:3000${myProfile?.avatar_url}`}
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

            {contentImage && (
              <div className="imgContentContainer">
                <img className="imgContent" src={contentImage} />
              </div>
            )}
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
