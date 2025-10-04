import useWidthHook from "../Hooks/useWidthHook";
import Aside from "./Aside";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useContextHook } from "../Hooks/useContextHook";

export default function Nav() {
  const [showAside, setShowAside] = useState(false);
  const width = useWidthHook();
  const { myProfile } = useContextHook();

  const handleShowAside = () => {
    setShowAside(!showAside);
  };

  return (
    <div className="principalNavContainer">
      <nav className="navContainer">
        {width > 1024 ? null : (
          <button onClick={handleShowAside} className="movilAsideBtn">
            <img
              alt="Bars icon"
              className="MovilAsideIcon"
              src="/svg/BarsWhite.svg"
            />
            <Aside showAside={showAside} />
          </button>
        )}
        <Link className="linkElement" to={"/"}>
          <div className="logoContainer">
            <img
              alt="FlowUp Logo"
              className="imgLogo"
              src="/imgs/FlowUpLogo.webp"
            />

            <h1 className="webTitleH1">FlowUp</h1>
          </div>
        </Link>
        {width > 768 ? (
          <div className="inputContainer">
            <input
              className="inputNavSearch"
              placeholder="Buscar en FlowUp"
              type="search"
            />
            <img
              alt="Magnifying glass icon"
              className="inputLupaSvg"
              src="/svg/LupaBlack.svg"
            />
          </div>
        ) : null}

        <div className="UserContainer">
          {width < 768 ? (
            <img
              alt="Magnifying glass icon"
              className="mobileSearchIcon"
              src="/svg/LupaWhite.svg"
            />
          ) : null}
          <Link className="userImgLink" to={`/profile/${myProfile?._id}`}>
            <img
              alt="User photo"
              src={`http://localhost:3000${myProfile?.avatar_url}`}
              className="imgUser"
            />
          </Link>

          {width > 1024 ? (
            <div className="divUsernameContainer">
              <h1 className="userH1">{myProfile?.user_alias}</h1>
              <h2 className="userNameH1">@{myProfile?.username}</h2>
            </div>
          ) : null}
        </div>
      </nav>
    </div>
  );
}
