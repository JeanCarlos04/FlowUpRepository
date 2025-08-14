// src/components/UploadAvatar.tsx
import React, { useState, useRef, useEffect } from "react";
import { useContextHook } from "../Hooks/useContextHook";

type UploadAvatarProps = {
  userId: string | undefined;
};

export default function UploadAvatar({ userId }: UploadAvatarProps) {
  const [avatar, setAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setCurrentUser, currentUser } = useContextHook();

  useEffect(() => {
    if (!userId) return;
    const savedAvatar = localStorage.getItem(`userAvatar_${userId}`);
    if (savedAvatar) {
      setAvatar(savedAvatar);
    } else if (currentUser?.avatar_url) {
      setAvatar(currentUser.avatar_url);
    } else {
      setAvatar(null);
    }
  }, [userId, currentUser]);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !userId) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      localStorage.setItem(`userAvatar_${userId}`, base64);
      setAvatar(base64);
      setCurrentUser((prev) => (prev ? { ...prev, avatar_url: base64 } : prev));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="avatar-upload-container"
      onClick={handleImageClick}
      title="Click para cambiar avatar"
    >
      {" "}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="avatar-input"
      />{" "}
      <img
        src={avatar || "/imgs/UsuarioNulo.webp"}
        alt="Avatar"
        className="avatar-image"
      />{" "}
      <div className="avatar-edit-btn">✏️ Editar</div>{" "}
    </div>
  );
}
