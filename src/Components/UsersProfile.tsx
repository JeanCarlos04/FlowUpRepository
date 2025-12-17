import BlueButton from "./BlueButton";
import type { Users } from "../Constants/Users";
import { useContextHook } from "../Hooks/useContextHook";
import UpdateProfile from "./UpdateProfile";
import FollowButton from "./FollowButton";
import UsersPost from "./UsersPost";
import { useState } from "react";
import UserComments from "./UserComments";
import UsersLikes from "./UserLikes";
import ShowFollows from "./ShowFollowers";
import { FaImage, FaPaperPlane } from "react-icons/fa6";
import UsersImgs from "./UsersImgs";
import { useForm } from "react-hook-form";
import useWidthHook from "../Hooks/useWidthHook";
import { Link } from "react-router-dom";

type UsersProfileProps = {
  profile: Users | undefined;
};

type FormType = { imgProfile: FileList };

export default function UsersProfile({ profile }: UsersProfileProps) {
  const { activeModal, setActiveModal, myProfile } = useContextHook();
  const [activeTab, setActiveTab] = useState<
    "post" | "media" | "comments" | "likes"
  >("post");
  const { register, handleSubmit, watch } = useForm<FormType>();
  const width = useWidthHook();

  const OpenUpdateModal = () => {
    setActiveModal({ ...activeModal, updateProfile: true });
  };

  const saveAvatarImg = async (data: FormType) => {
    const formData = new FormData();
    formData.append("avatar_url", data.imgProfile[0]);

    await fetch(`http://localhost:3000/user/uploadAvatar/${myProfile?._id}`, {
      method: "PATCH",
      body: formData,
    });
  };

  const avatarImg = watch("imgProfile");

  if (!profile || !profile.links || !profile.createdAt) return;

  return (
    <section className="profileSection">
      <header className="profileHeader">
        <div
          className={
            myProfile?._id === profile._id
              ? "profileSubContainerHorizontal"
              : "profileSubContainer"
          }
        >
          <div className="profileImgNamesDiv">
            {profile._id === myProfile?._id && (
              <input
                style={{ display: "none" }}
                id="inputAvatarImg"
                {...register("imgProfile")}
                type="file"
              ></input>
            )}

            <img
              onClick={() => document.getElementById("inputAvatarImg")?.click()}
              alt="User photo"
              className="profileUserImg"
              src={`http://localhost:3000/uploads/${profile.avatar_url}`}
            />
            <div className="profileNamesContainer">
              <h1 className="profileName">{profile.user_alias}</h1>
              <h2 className="profileUsername">@{profile.username}</h2>
            </div>
          </div>

          <div className="profileUpdateSaveDiv">
            {avatarImg?.length > 0 && (
              <>
                {profile._id === myProfile?._id && (
                  <form onSubmit={handleSubmit(saveAvatarImg)}>
                    <button className="btnSaveAvatar">
                      {width > 767 ? "Save" : null}{" "}
                      <FaImage className="profileSaveIcon" />
                    </button>
                  </form>
                )}
              </>
            )}

            {profile._id === myProfile?._id ? (
              <BlueButton
                onClick={OpenUpdateModal}
                text="Edit profile"
                textSize="15px"
                buttonWidth="100%"
                buttonHeight="40px"
                radius="100px"
                paddingInline="20px"
                backgroundColor="#222222"
                img="/svg/EditWhite.svg"
                border="solid 1px rgb(53, 53, 53)"
                imgSize="18px"
              />
            ) : (
              <FollowButton
                buttonWidth="100%"
                buttonHeight="40px"
                radius="100px"
                backgroundColor="#222222"
                img="/svg/EditWhite.svg"
                border="solid 1px rgb(53, 53, 53)"
                imgSize="18px"
                textSize="16px"
                profileId={profile._id}
              />
            )}
            {myProfile?._id !== profile._id && (
              <Link
                className="sendMessageLink"
                to={`/messages/chat/${profile._id}`}
              >
                <button className="sendMessageBtn">
                  Send message <FaPaperPlane />
                </button>
              </Link>
            )}
          </div>
        </div>

        {profile.bio && <p className="profileBio">{profile.bio}</p>}

        <div className="profileMoreInfoContainer">
          <h3 className="moreInfo">
            <img
              alt="Calendar icon"
              className="moreInfoIcon"
              src="/svg/CalendarGray.svg"
            />{" "}
            Joined - {new Date(profile.createdAt).toLocaleString()}
          </h3>
          <h3 className="moreInfo">
            <img
              alt="Location icon"
              className="moreInfoIcon"
              src="/svg/LocationGray.svg"
            />{" "}
            {profile?.location}
          </h3>
          <p className="moreInfo">
            {" "}
            <img
              alt="Link icon"
              className="moreInfoIcon"
              src="/svg/LinkGray.svg"
            />{" "}
            {profile.links.length < 1 ? "No links" : profile.links}
          </p>
        </div>

        <div className="profileCountsDiv">
          <h3
            onClick={() =>
              setActiveModal({ ...activeModal, followsModal: true })
            }
            className="profileCounts"
          >
            Follwing:{" "}
            <span className="spanCounts">{profile?.following_count}</span>
          </h3>
          <h3
            onClick={() =>
              setActiveModal({ ...activeModal, followsModal: true })
            }
            className="profileCounts"
          >
            {" "}
            Followers:{" "}
            <span className="spanCounts">{profile?.followers_count}</span>
          </h3>
          <h3 className="profileCounts">
            Posts: <span className="spanCounts">{profile.post_count}</span>
          </h3>
        </div>
      </header>

      <div className="profileBtnsContainer">
        <button
          onClick={() => setActiveTab("post")}
          className={activeTab === "post" ? "active" : `profileInteractionBtns`}
        >
          Posts
        </button>
        <button
          onClick={() => setActiveTab("media")}
          className={
            activeTab === "media" ? "active" : `profileInteractionBtns`
          }
        >
          Media
        </button>
        <button
          onClick={() => setActiveTab("comments")}
          className={
            activeTab === "comments" ? "active" : `profileInteractionBtns`
          }
        >
          Comments
        </button>
        <button
          onClick={() => setActiveTab("likes")}
          className={
            activeTab === "likes" ? "active" : `profileInteractionBtns`
          }
        >
          Likes
        </button>
      </div>

      <article>
        {activeTab === "post" && <UsersPost userId={profile._id} />}
        {activeTab === "comments" && <UserComments userId={profile._id} />}
        {activeTab === "likes" && <UsersLikes userId={profile._id} />}
        {activeTab === "media" && <UsersImgs />}
      </article>

      {activeModal.updateProfile && <UpdateProfile />}
      <ShowFollows />
    </section>
  );
}
