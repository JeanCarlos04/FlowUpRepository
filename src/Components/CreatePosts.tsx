import { useContextHook } from "../Hooks/useContextHook";
import { useForm } from "react-hook-form";
import BlueButton from "./BlueButton";
import { useEffect, useState } from "react";
import CloseModalBtn from "./CloseModalBtn";
import usePostApi from "../Api/postApi";

type FormType = {
  text: string;
  imgs: FileList;
};

export default function CrearPost() {
  const [contentImage, setContentImage] = useState<string | null>(null);

  const {
    setHideCreatePost,
    hideCreatePost,
    currentUser,
    getAvatar,
    setUserPosts, // <- Asegúrate que esta función esté en tu contexto y la importes aquí
  } = useContextHook();

  const { createPostOnServer } = usePostApi();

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
    let imgsUrls: string[] | undefined = undefined;

    if (data.imgs.length > 0) {
      const image = data.imgs[0];
      const imageLoaded = URL.createObjectURL(image);
      imgsUrls = [imageLoaded];
    }

    try {
      if (!currentUser) return;

      const newPost = {
        user: {
          id: currentUser?._id,
          user_alias: currentUser?.user_name,
          user_name: currentUser?.user_name,
          avatar_url: currentUser?.avatar_url,
          is_verified: currentUser?.is_verified,
        },
        _id: crypto.randomUUID(),
        text: data.text,
        imgs: imgsUrls,
        video_url: [],
        created_at: new Date().toISOString(), // mejor usar ISO string para consistencia
        likes: 0,
        shares: 0,
        is_liked_by_current_user: false,
        location: "Santo Domingo Norte",
        tags: [],
        comments: [],
      };

      // Aquí mandas a crear el post en el backend
      await createPostOnServer(newPost);

      // Luego actualizas el estado local para que aparezca el nuevo post en la UI
      setUserPosts((prevPosts) => [newPost, ...prevPosts]);

      reset();
      setHideCreatePost(false);
      setContentImage(null);
    } catch (error) {
      console.error("Error creando post:", error);
    }
  });

  return (
    <div onClick={() => setHideCreatePost(false)} className="modalLayout">
      <section
        onClick={(e) => e.stopPropagation()}
        className="createPostSection"
      >
        <CloseModalBtn
          setShowModal={setHideCreatePost}
          showModal={hideCreatePost}
        />
        <form className="createPostForm" onSubmit={handleOnSubmit}>
          <div className="createPostDivHeader">
            <img
              className="createPostMyUser"
              src={getAvatar(currentUser._id)}
            />
            <h1 className="createPostUsername">{currentUser?.user}</h1>
          </div>
          <div>
            {errors.text && (
              <span style={{ color: "red" }}>{errors.text.message}</span>
            )}
            <textarea
              rows={5}
              maxLength={250}
              className="addCommentTextarea"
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

            <BlueButton
              onClick={handleOnSubmit}
              paddingInline="15px"
              buttonHeight="30px"
              buttonWidth="100px"
              text="Post"
              img="/svg/PlumaWhite.svg"
              textSize="18px"
              imgSize="20px"
            />
          </div>
        </form>
      </section>
    </div>
  );
}
