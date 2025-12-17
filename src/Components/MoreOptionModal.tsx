import FollowButton from "./FollowButton";
import { FaEye, FaRegPaperPlane } from "react-icons/fa6";
import type { Users } from "../Constants/Users";
import { Link } from "react-router-dom";
import { useContextHook } from "../Hooks/useContextHook";

type MoreOptionModalProps = {
  users: Users;
};

export default function MoreOptionModal({ users }: MoreOptionModalProps) {
  const { setToggleShowModal } = useContextHook();

  return (
    <>
      <div className="optionsLayout">
        <div
          onClick={() => setToggleShowModal(false)}
          className="optionsContainer"
        >
          <div className="optionBtn">
            <Link className="linkElement" to={`/profile/${users._id}`}>
              <span className="optionBtnText">
                View Profile <FaEye />
              </span>
            </Link>
          </div>

          <div onClick={(e) => e.stopPropagation()} className="optionBtn">
            <span className="optionBtnText">
              Follow <FollowButton profileId={users._id} />
            </span>
          </div>
          <div className="optionBtn">
            <Link className="linkElement" to={`/messages/chat/${users._id}`}>
              <span className="optionBtnText">
                Send message <FaRegPaperPlane />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
