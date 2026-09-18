export type Page = {
  path: string;
  title: string;
  html: string;
  text: string;
  group: string;
  children: { href: string; text: string }[];
};
export type SearchItem = {
  path: string;
  title: string;
  text: string;
  group: string;
};
