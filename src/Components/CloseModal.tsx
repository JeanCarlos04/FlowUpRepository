import { FaXmark } from "react-icons/fa6";

type CloseModalBtn = {
  showModal: {
    createPost: boolean;
    createReply: boolean;
    updateProfile: boolean;
  };
  setShowModal: React.Dispatch<
    React.SetStateAction<{
      createPost: boolean;
      createReply: boolean;
      updateProfile: boolean;
      followsModal: boolean;
    }>
  >;
};

export default function CloseModalBtn({
  showModal,
  setShowModal,
}: CloseModalBtn) {
  return (
    <>
      <button
        onClick={() =>
          setShowModal({
            ...showModal,
            createPost: false,
            createReply: false,
            updateProfile: false,
            followsModal: false,
          })
        }
        className="btnClose"
      >
        <FaXmark className="cancelIcon" />
      </button>
    </>
  );
}
