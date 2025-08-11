type Hashtag = {
  id: string;
  tag: string;
  usageCount?: number;
  relatedPosts?: string[];
};

export const exampleHashtagsDetailed: Hashtag[] = [
  {
    id: "h1",
    tag: "Video Juegos",
    usageCount: 345,
    relatedPosts: ["post1", "post2"],
  },
  { id: "h2", tag: "programacion", usageCount: 1200 },
  { id: "h3", tag: "Maquillaje", usageCount: 980, relatedPosts: ["post3"] },
];
