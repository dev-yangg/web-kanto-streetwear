import { IGatsbyImageData } from "gatsby-plugin-image";
import { SiteImage } from "./image";

export type Product = {
  slug: string;
  name: string;
  date: string;
  stock: number;
  tags: string[];
  buyUrl: string;
  images: SiteImage[];
  description: string;
};
