type CloseModalBtn = {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function CloseModalBtn({
  showModal,
  setShowModal,
}: CloseModalBtn) {
  return (
    <>
      {showModal && (
        <button onClick={() => setShowModal(false)} className="btnClose">
          <img className="cancelIcon" src="/svg/CancelIcon.svg" />
        </button>
      )}
    </>
  );
}
