type BlueButtonProps = {
  text: string;
  textSize: string;
  buttonWidth: string;
  buttonHeight: string;
  img?: string;
  imgSize?: string;
  paddingInline?: string;
  altImg?: string;
  radius?: string;
  backgroundColor?: string;
  onClick?: () => void;
  setActiveTab?: React.Dispatch<React.SetStateAction<"yourPage" | "following">>;
  tabValue?: "yourPage" | "following";
  isActive?: boolean;
  border?: string;
};

export default function BlueButton({
  text,
  textSize,
  buttonWidth,
  buttonHeight,
  img,
  imgSize,
  paddingInline,
  altImg,
  setActiveTab,
  tabValue,
  onClick,
  isActive,
  backgroundColor,
  border,
  radius,
}: BlueButtonProps) {
  return (
    <button
      onClick={() => {
        if (onClick) {
          onClick();
        } else if (setActiveTab && tabValue) {
          setActiveTab(tabValue);
        }
      }}
      style={{
        backgroundColor: backgroundColor,
        borderRadius: radius,
        fontSize: textSize,
        width: buttonWidth,
        height: buttonHeight,
        paddingInline: paddingInline,
        border: border,
      }}
      className={`newPostBtn ${
        isActive === true ? "active" : isActive === false ? "notActive" : ""
      }`}
    >
      {text}
      {img ? (
        <img
          alt={altImg}
          style={{ width: imgSize, height: imgSize }}
          className="newPostIcon"
          src={`${img}`}
        />
      ) : null}
    </button>
  );
}
