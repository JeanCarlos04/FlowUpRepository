import { FaRegPenToSquare } from "react-icons/fa6";
import CloseModalBtn from "./CloseModal";
import { useContextHook } from "../Hooks/useContextHook";
import { useForm } from "react-hook-form";

export default function UpdateProfile() {
  const { setActiveModal, activeModal, myProfile, refreshUI } =
    useContextHook();
  const { register, reset, handleSubmit } = useForm();

  const submit = handleSubmit((data) => {
    const { user_alias, bio, location, links } = data;

    const updates = {
      user_alias: user_alias,
      bio: bio,
      location: location,
      links: links,
    };

    fetch(`http://localhost:3000/updateProfile/${myProfile?._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        updates,
      }),
    }).then((res) => {
      if (res.ok) refreshUI();
    });

    reset();
  });

  return (
    <div className="containerUpdateProfile">
      <form onSubmit={submit} className="formUpdateProfile">
        <CloseModalBtn setShowModal={setActiveModal} showModal={activeModal} />
        <header className="formUpdateHeader">
          <img className="flowUpLogo" src="/imgs/FlowUpLogo.webp" />
          <h1 className="formUpdateHeaderTitle">FlowUp</h1>
        </header>

        <input
          {...register("user_alias")}
          placeholder="Update user alias"
          className="updateProfileInput"
          type="text"
        />
        <input
          {...register("bio")}
          placeholder="Update user bio"
          className="updateProfileInput"
          type="text"
        />
        <input
          {...register("location")}
          placeholder="Update user location"
          className="updateProfileInput"
          type="text"
        />
        <input
          {...register("links")}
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
