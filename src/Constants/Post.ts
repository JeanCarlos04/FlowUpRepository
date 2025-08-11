export type Post = {
  user: {
    // ✅
    id: `${string}-${string}-${string}-${string}-${string}`;
    user_alias: string;
    user_name: string;
    avatar_url: string;
    is_verified?: boolean;
    is_following?: boolean;
  };
  _id: `${string}-${string}-${string}-${string}-${string}`; // ✅
  text: string; // ✅
  imgs?: string[];
  video_url?: string[];
  created_at: Date | string; // ✅
  likes: number;
  shares: number;
  is_liked_by_current_user: boolean;
  location?: string;
  tags?: string[];
  comments?: Post[];
  replies?: Post[];
};

export const posts: Post[] = [
  {
    user: {
      id: crypto.randomUUID(),
      user_alias: "Jean Carlos",
      user_name: "jean_CCF",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: false,
      is_following: true,
    },
    _id: crypto.randomUUID(),
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
    created_at: new Date(),
    likes: 0,
    shares: 0,
    is_liked_by_current_user: false,
    comments: [],
  },
  {
    user: {
      id: crypto.randomUUID(),
      user_alias: "Ana Pérez",
      user_name: "ana_pz",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: true,
    },
    _id: crypto.randomUUID(),
    text: "¡Amo programar en React! ❤️ #frontend #dev",
    created_at: new Date("2025-06-05T10:45:00"),
    likes: 120,
    shares: 8,
    is_liked_by_current_user: true,
    location: "Santo Domingo",
    tags: ["React", "Developer"],
    comments: [],
  },
  {
    user: {
      id: crypto.randomUUID(),
      user_alias: "Carlos Rodríguez",
      user_name: "c_rodz",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: false,
    },
    _id: crypto.randomUUID(),
    text: "Nuevo lanzamiento por parte de Nintendo, llega la nueva Nintendo Switch 2!",
    created_at: new Date("2025-06-04T17:20:00"),
    likes: 300,
    imgs: ["/imgs/NintendoSwitch.webp"],
    shares: 21,
    is_liked_by_current_user: false,
    video_url: ["https://example.com/video.mp4"],
    comments: [],
  },
  {
    user: {
      id: crypto.randomUUID(),
      user_alias: "Lucía Gómez",
      user_name: "lucy_dev",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: true,
    },
    _id: crypto.randomUUID(),
    text: "¿Alguien más ama trabajar con TailwindCSS? 🧵",
    created_at: new Date("2025-06-03T08:10:00"),
    likes: 89,
    shares: 5,
    is_liked_by_current_user: true,
    tags: ["Tailwind", "CSS", "Frontend"],
    comments: [],
  },
  {
    user: {
      id: crypto.randomUUID(),
      user_alias: "David Ruiz",
      user_name: "david_rz",
      avatar_url: "/imgs/UsuarioNulo.webp",
      is_verified: false,
    },
    _id: crypto.randomUUID(),
    text: "Nuevo trailer de minecraft disponible ya en Youtube! 😎",
    imgs: ["/imgs/MinecraftImg.jpg"],
    created_at: new Date("2025-06-02T13:00:00"),
    likes: 145,
    shares: 10,
    is_liked_by_current_user: false,
    location: "Buenos Aires",
    comments: [],
  },
];
