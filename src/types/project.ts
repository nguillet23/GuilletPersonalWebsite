export interface Project {
  num: string; // "001"
  title: string;
  image?: string; // path under /Content; omit for private projects (shows a placeholder)
  imagePosition?: string; // CSS object-position for the cropped card/modal image, e.g. "50% 85%"
  tags: string[];
  shortDesc: string;
  details: string; // paragraphs, split on \n\n when rendered
  github?: string;
  dashboard?: string;
  live?: string;
}
