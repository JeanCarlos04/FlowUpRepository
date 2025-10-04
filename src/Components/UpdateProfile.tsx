import { FaRegPenToSquare } from "react-icons/fa6";
import CloseModalBtn from "./CloseModal";
import { useContextHook } from "../Hooks/useContextHook";
import { useState } from "react";

export default function UpdateProfile() {
  const { setActiveModal, activeModal, myProfile } = useContextHook();
  const [user_alias, setUser_alias] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [links, setLinks] = useState("");

  const updateProfile = async () => {
    const res = fetch(`http://localhost:3000/updateProfile/${myProfile?._id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_alias: user_alias,
        bio: bio,
        location: location,
        links: links,
      }),
    });

    (await res).json();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateProfile();
  };

  return (
    <div className="containerUpdateProfile">
      <form onSubmit={handleSubmit} className="formUpdateProfile">
        <CloseModalBtn setShowModal={setActiveModal} showModal={activeModal} />
        <header className="formUpdateHeader">
          <img className="flowUpLogo" src="/imgs/FlowUpLogo.webp" />
          <h1 className="formUpdateHeaderTitle">FlowUp</h1>
        </header>

        <input
          onChange={(e) => setUser_alias(e.target.value)}
          placeholder="Update user alias"
          className="updateProfileInput"
          type="text"
        />
        <input
          onChange={(e) => setBio(e.target.value)}
          placeholder="Update user bio"
          className="updateProfileInput"
          type="text"
        />
        <input
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Update user location"
          className="updateProfileInput"
          type="text"
        />
        <input
          onChange={(e) => setLinks(e.target.value)}
          placeholder="Update user links"
          className="updateProfileInput"
          type="text"
        />
        <button className="updateBtn">
          Update <FaRegPenToSquare />
        </button>
      </form>
    </div>
  );
}
