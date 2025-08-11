export type Users = {
  id: `${string}-${string}-${string}-${string}-${string}`; // ✅
  user: string; // ✅
  user_name: string; // ✅
  avatar_url: string; // ✅
  is_verified?: boolean; // ✅
  password_hash: string; // ✅
  bio?: string; // ✅
  location?: string; // ✅
  banner_url?: string; // ✅
  followers_count?: number; // ✅
  following_count?: number; // ✅
  posts_count?: number; // ✅
  created_at?: Date | string; // ✅
  email?: string; // ✅
  is_private?: boolean; // ✅
  is_following?: boolean; // ✅
};

export const users: Users[] = [
  {
    id: crypto.randomUUID(),
    user: "Jean Carlos",
    user_name: "jean_ccf",
    avatar_url: "/imgs/UsuarioNulo.webp",
    is_verified: true,
    password_hash: "hashed_password_example",
    bio: "Desarrollador frontend amante de React y TypeScript.",
    location: "Santo Domingo Este, RD",
    banner_url: "/imgs/banner1.jpg",
    followers_count: 1520,
    following_count: 312,
    posts_count: 58,
    created_at: "2022-08-15",
    email: "jean@example.com",
    is_private: false,
    is_following: false,
  },
  {
    id: crypto.randomUUID(),
    user: "María González",
    user_name: "mari_g",
    avatar_url: "/imgs/UsuarioNulo.webp",
    is_verified: false,
    password_hash: "hashed_password_example",
    bio: "Diseñadora UX/UI, café y arte digital 🎨",
    location: "Santiago, RD",
    banner_url: "/imgs/banner2.jpg",
    followers_count: 950,
    following_count: 421,
    posts_count: 76,
    created_at: "2021-11-02",
    is_private: true,
    is_following: true,
  },
  {
    id: crypto.randomUUID(),
    user: "Carlos Méndez",
    user_name: "charlycode",
    avatar_url: "/imgs/UsuarioNulo.webp",
    is_verified: true,
    password_hash: "hashed_password_example",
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
  },
];
