// Everything on the page that is personal lives here, so it is easy to update.
const BASE = import.meta.env.BASE_URL;
export const asset = (p: string) => BASE + p.replace(/^\//, "");

export const CREATOR = {
  name: "Aliya Tazhibayeva",
  city: "San Francisco",
  handle: "its_aliya_kz",
  instagram: "https://www.instagram.com/its_aliya_kz",
  tiktok: "https://www.tiktok.com/@its_aliya_kz",
  email: "" as string, // add a business email here when ready, e.g. "name@example.com"
};

export type Clip = { id: string; title: string; src: string; poster: string; label: string };
export type Category = {
  id: "beauty" | "fashion" | "lifestyle" | "tech";
  name: string;
  blurb: string;
  photo: string;
  photoAlt: string;
  clips: Clip[];
  soonNote: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "beauty",
    name: "Beauty",
    blurb: "Skincare and makeup shown the way I actually use them.",
    photo: asset("photos/beauty-flag.webp"),
    photoAlt: "Aliya taking a close selfie outdoors on a tree-lined walkway",
    soonNote: "",
    clips: [
      { id: "beauty-1", title: "Skincare, explained", src: asset("videos/beauty-1.mp4"), poster: asset("videos/beauty-1.jpg"), label: "Concept video · Not sponsored" },
      { id: "beauty-2", title: "Ampoule, unboxed", src: asset("videos/beauty-2.mp4"), poster: asset("videos/beauty-2.jpg"), label: "Concept video · Not sponsored" },
      { id: "beauty-3", title: "Beauty device, tested", src: asset("videos/beauty-3.mp4"), poster: asset("videos/beauty-3.jpg"), label: "Concept video · Not sponsored" },
    ],
  },
  { id: "fashion", name: "Fashion", blurb: "How I'd actually wear it: on the street, not on a runway.", photo: asset("photos/edit.jpg"), photoAlt: "Aliya in a red jacket on a city street", clips: [], soonNote: "Styling videos arriving soon" },
  { id: "lifestyle", name: "Lifestyle", blurb: "Products in the small moments that make up my day.", photo: asset("photos/outing.jpg"), photoAlt: "Aliya in a tunnel of lights", clips: [], soonNote: "Lifestyle videos arriving soon" },
  { id: "tech", name: "Tech & Software", blurb: "Apps and gadgets explained simply, the way a friend would.", photo: asset("photos/setup.jpg"), photoAlt: "Aliya working on a laptop in a pink striped shirt", clips: [], soonNote: "Tech walkthroughs arriving soon" },
];
