export type Audience = "public" | "private";

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  coverImage?: string;
  duration: string;
  summary: string;
  youtubeId: string;
  audience: Audience;
};

export type ThematicArea = {
  id: string;
  title: string;
  objective: string;
  tone: string;
  expectedFeeling: string;
};

export type Module = {
  id: string;
  areaId: string;
  slug: string;
  title: string;
  coverImage?: string;
  tagline: string;
  description: string;
  audience: Audience;
  lessons: Lesson[];
};

export type LearningTrack = {
  id: string;
  title: string;
  description: string;
  moduleSlugs: string[];
};

export type UserSession = {
  email: string;
  name: string;
  role: "user" | "admin";
  subscribed: boolean;
};
