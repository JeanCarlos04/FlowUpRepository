import UploadAvatar from "./uploadAvatar";
import CloseModalBtn from "./CloseModalBtn";

type EditProfileProps = {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditProfile({
  showModal,
  setShowModal,
}: EditProfileProps) {
  return (
    <>
      
      <div className="modalOverlay" onClick={() => setShowModal(false)}></div>
      <section className="sectionEditProfile">
        <CloseModalBtn showModal={showModal} setShowModal={setShowModal} />
        <header className="headerEditProfile">
          <h1 className="h1EditProfile">Edit Profile</h1>
        </header>
        <div className="divEditProfile">
          <UploadAvatar />
          <form className="formEditProfile">
            <input
              className="inputEdit"
              type="text"
              placeholder="Name"
              maxLength={10}
            />

            <input
              className="inputEditBio"
              type="text"
              placeholder="Bio"
              maxLength={150}
            />

            <input
              className="inputEdit"
              type="text"
              placeholder="Location"
              maxLength={30}
            />

            <input
              className="inputEdit"
              type="url"
              placeholder="Website"
              maxLength={120}
            />
          </form>
          <div className="buttonDivEdit">
            <button className="buttonEdit">Save</button>
            </div>
        </div>
      </section>
    </>
  );
}
