import { myProfile } from "../Constants/MyProfile";

export default function AsideProfile() {
  return (
    <>
      <div className="principalUsersAsideContainer">
        <aside className="containerAsideProfile">
          <div className="iconsContainer">
            <header className="general">
              <img src={myProfile.avatar_url} className="imgUser" />
              <div>
                <h1 className="userH1">{myProfile.user_alias}</h1>
                <h2 className="userNameH1">@{myProfile.user_name}</h2>
              </div>
            </header>

            <div className="iconSeparator">
              <div className="general">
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
      </div>
    </>
  );
}
