import type { IconType } from "react-icons";

type EmpyMessageProps = {
  message: string;
  Icon: IconType;
};

export default function EmpyMessage({ message, Icon }: EmpyMessageProps) {
  return (
    <div className="emptyMessageDiv">
      <Icon className="emptyMessageIcon" />
      <h2 className="emptyMessageText">{message}</h2>
    </div>
  );
}
