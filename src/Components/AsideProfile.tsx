import { useContextHook } from "../Hooks/useContextHook";
import { useState } from "react";
import EditProfile from "./EditProfile";

export default function AsideProfile() {
  const { currentUser, getAvatar } = useContextHook();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="principalUsersAsideContainer">
        <aside className="containerAsideProfile">
          <div className="iconsContainer">
            <header className="general">
              <img src={getAvatar(currentUser._id)} className="imgUser" />
              <div>
                <h1 className="userH1">{currentUser?.user_name}</h1>
                <h2 className="userNameH1">@{currentUser?.user}</h2>
              </div>
            </header>

            <div className="iconSeparator">
              <div className="general"
                onClick={() => setShowModal(true)}
              >
                <img
                  src="/svg/UserEdit.svg"
                  alt="User Edit"
                  className="iconAside"
                />
                Edit Profile
              </div>
              <div className="general">
                <img
                  src="/svg/Lightbulb.svg"
                  alt="Light Mode"
                  className="iconAside"
                />{" "}
                Light Mode
              </div>
              <div className="general">
                <img
                  src="/svg/Language.svg"
                  alt="Language"
                  className="iconAside"
                />{" "}
                Language
              </div>
              <div className="general">
                <img src="/svg/Gear.svg" alt="Settings" className="iconAside" />{" "}
                Settings
              </div>
              <div className="general">
                <img
                  src="/svg/LogOut.svg"
                  alt="Log Out"
                  className="iconAside"
                />{" "}
                Log Out
              </div>
            </div>
          </div>
        </aside>
        {showModal && (
          <EditProfile showModal={showModal} setShowModal={setShowModal} />
        )}
      </div>
    </>
  );
}
