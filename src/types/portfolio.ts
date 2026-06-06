export type Skill = {
  id: string;
  name: string;
  summary: string;
};

export type Game = {
  id: string;
  title: string;
  shortDescription: string;
  pitch: string;
  engineTools: string[];
  platform: string;
  role: string;
  responsibilities: string[];
  keySystems: string[];
  skillIds: string[];
  mediaLabel: string;
};

export type Profile = {
  name: string;
  title: string;
  intro: string;
};

export type ContactLink = {
  label: string;
  href: string;
};

export type PortfolioContent = {
  profile: Profile;
  aboutText: string;
  email: string;
  contactLinks: ContactLink[];
  skills: Skill[];
  games: Game[];
};
