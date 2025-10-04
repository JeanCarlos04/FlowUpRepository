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
import { FaFloppyDisk } from "react-icons/fa6";

type UsersProfileProps = {
  profile: Users | undefined;
};

export default function UsersProfile({ profile }: UsersProfileProps) {
  const { activeModal, setActiveModal, myProfile } = useContextHook();
  const [activeTab, setActiveTab] = useState<
    "post" | "media" | "comments" | "likes"
  >("post");
  const [avatar, setAvatar] = useState<File | null>(null);

  const OpenUpdateModal = () => {
    setActiveModal({ ...activeModal, updateProfile: true });
  };

  const saveAvatarImg = async () => {
    const formData = new FormData();

    if (avatar) formData.append("imgProfile", avatar);

    const res = await fetch(
      `http://localhost:3000/uploadAvatar/${myProfile?._id}`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    console.log(data);
  };

  if (!profile || !profile.links || !profile.createdAt)
    return (
      <>
        <div>Usuario no encontrado</div>
      </>
    );

  return (
    <section className="profileSection">
      <header className="profileHeader">
        <div className="profileSubContainer">
          <div className="profileImgNamesDiv">
            <input
              style={{ display: "none" }}
              id="inputAvatarImg"
              onChange={(e) => {
                const fileInput = e.target as HTMLInputElement;
                if (fileInput.files && fileInput.files[0]) {
                  setAvatar(fileInput.files[0]);
                }
              }}
              type="file"
            />
            <img
              onClick={() => document.getElementById("inputAvatarImg")?.click()}
              alt="User photo"
              className="profileUserImg"
              src={`http://localhost:3000${profile.avatar_url}`}
            />
            <div className="profileNamesContainer">
              <h1 className="profileName">{profile.user_alias}</h1>
              <h2 className="profileUsername">@{profile.username}</h2>
            </div>
          </div>
          <div className="profileUpdateSaveDiv">
            {avatar && (
              <FaFloppyDisk
                onClick={saveAvatarImg}
                className="profileSaveIcon"
              />
            )}

            {profile._id === myProfile?._id ? (
              <BlueButton
                onClick={OpenUpdateModal}
                text="Update"
                textSize="15px"
                buttonWidth="115px"
                buttonHeight="34px"
                img="/svg/EditWhite.svg"
                imgSize="18px"
              />
            ) : (
              <FollowButton profileId={profile._id} />
            )}
          </div>
        </div>

        <p className="profileBio">{profile.bio}</p>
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
          <h3 className="moreInfo">
            {" "}
            <img
              alt="Link icon"
              className="moreInfoIcon"
              src="/svg/LinkGray.svg"
            />{" "}
            {profile.links.length < 1 ? "No links" : profile.links}
          </h3>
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
      </article>

      {activeModal.updateProfile && <UpdateProfile />}
      <ShowFollows />
    </section>
  );
}
