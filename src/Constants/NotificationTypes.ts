import type { Users } from "./Users";

type NotificationType =
  | "like"
  | "comment"
  | "follow"
  | "mention"
  | "system"
  | "other";

export type Notification = {
  id: `${string}-${string}-${string}-${string}-${string}`;
  fromUser?: Users;
  toUserId: number;
  type: NotificationType;
  message: string;
  relatedPostId?: string;
  relatedCommentId?: string;
  isRead: boolean;
  creation_date: Date;
  link?: string;
};

export const notifications: Notification[] = [
  {
    id: crypto.randomUUID(),
    fromUser: {
      id: crypto.randomUUID(),
      user: "Carlos Méndez",
      user_name: "charlycode",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: true,
      bio: "Backender obsesionado con bases de datos y APIs 🧠",
      location: "La Romana, RD",
      banner_url: "/imgs/banner3.jpg",
      followers_count: 1200,
      following_count: 134,
      posts_count: 33,
      created_at: new Date(),
      email: "charly@example.com",
      is_private: false,
      is_following: true,
      password_hash: "carlos01",
    },
    toUserId: 1,
    type: "like",
    message: "Le dio like a tu publicación",
    relatedPostId: "post123",
    isRead: false,
    creation_date: new Date(),
    link: "/post/post123",
  },

  {
    id: crypto.randomUUID(),
    fromUser: {
      id: crypto.randomUUID(),
      user: "Carlos Méndez",
      user_name: "charlycode",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: true,
      bio: "Backender obsesionado con bases de datos y APIs 🧠",
      location: "La Romana, RD",
      banner_url: "/imgs/banner3.jpg",
      followers_count: 1200,
      following_count: 134,
      posts_count: 33,
      created_at: "2023-01-25",
      email: "charly@example.com",
      is_private: false,
      is_following: true,
      password_hash: "carlos01",
    },
    toUserId: 1,
    type: "comment",
    message: "Comentó tu publicación",
    relatedPostId: "post123",
    relatedCommentId: "comment456",
    isRead: false,
    creation_date: new Date(),
    link: "/post/post123#comment456",
  },
  {
    id: crypto.randomUUID(),
    fromUser: {
      id: crypto.randomUUID(),
      user: "Carlos Méndez",
      user_name: "charlycode",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: true,
      bio: "Backender obsesionado con bases de datos y APIs 🧠",
      location: "La Romana, RD",
      banner_url: "/imgs/banner3.jpg",
      followers_count: 1200,
      following_count: 134,
      posts_count: 33,
      created_at: "2023-01-25",
      email: "charly@example.com",
      is_private: false,
      is_following: true,
      password_hash: "carlos01",
    },
    toUserId: 1,
    type: "follow",
    message: "Empezó a seguirte",
    isRead: true,
    creation_date: new Date(),
    link: "/user/303",
  },

  {
    id: crypto.randomUUID(),
    fromUser: {
      id: crypto.randomUUID(),
      user: "Carlos Méndez",
      user_name: "charlycode",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: true,
      bio: "Backender obsesionado con bases de datos y APIs 🧠",
      location: "La Romana, RD",
      banner_url: "/imgs/banner3.jpg",
      followers_count: 1200,
      following_count: 134,
      posts_count: 33,
      created_at: "2023-01-25",
      email: "charly@example.com",
      is_private: false,
      is_following: true,
      password_hash: "carlos01",
    },
    toUserId: 1,
    type: "comment",
    message: "Comentó tu publicación",
    relatedPostId: "post123",
    relatedCommentId: "comment456",
    isRead: false,
    creation_date: new Date(),
    link: "/post/post123#comment456",
  },
  {
    id: crypto.randomUUID(),
    fromUser: {
      id: crypto.randomUUID(),
      user: "Carlos Méndez",
      user_name: "charlycode",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: true,
      bio: "Backender obsesionado con bases de datos y APIs 🧠",
      location: "La Romana, RD",
      banner_url: "/imgs/banner3.jpg",
      followers_count: 1200,
      following_count: 134,
      posts_count: 33,
      created_at: "2023-01-25",
      email: "charly@example.com",
      is_private: false,
      is_following: true,
      password_hash: "carlos01",
    },
    toUserId: 1,
    type: "comment",
    message: "Te envio una solicitud",
    relatedPostId: "post123",
    relatedCommentId: "comment456",
    isRead: false,
    creation_date: new Date(),
    link: "/post/post123#comment456",
  },
];
