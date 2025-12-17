import useWidthHook from "../Hooks/useWidthHook";
import Aside from "./Aside";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useContextHook } from "../Hooks/useContextHook";
import { useNavigate } from "react-router-dom";
import { FaMagnifyingGlass } from "react-icons/fa6";

export default function Nav() {
  const [showAside, setShowAside] = useState(false);
  const width = useWidthHook();
  const { myProfile, setSearch } = useContextHook();
  const navigate = useNavigate();

  const handleShowAside = () => {
    setShowAside(!showAside);
  };

  if (!myProfile?._id) {
    navigate("/login");
  }

  const handleSearchByURL = (search: string) => {
    if (window.location.pathname.includes("/messages")) {
      setSearch({ value: search, searchType: "chats" });
    } else {
      setSearch({ value: search, searchType: "posts" });
    }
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
        {width > 767 ? (
          <div className="inputContainer">
            <input
              onChange={(e) => handleSearchByURL(e.target.value)}
              className="inputNavSearch"
              placeholder="Buscar en FlowUp"
              type="search"
            />
            <FaMagnifyingGlass className="inputLupaSvg" />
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
              src={`http://localhost:3000/uploads/${myProfile?.avatar_url}`}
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
