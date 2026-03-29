export type HomeSection = {
  id: string;
  title: string;
  description: string;
};

export type HomeScreenContent = {
  eyebrow: string;
  title: string;
  description: string;
  sections: HomeSection[];
};
