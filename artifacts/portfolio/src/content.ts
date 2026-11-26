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

export type Character = { name: string; note: string; image: string; alt: string; accent: string };

export const CHARACTERS: Character[] = [
  { name: "THE GLOW", note: "Beauty, up close", image: asset("photos/glow.jpg"), alt: "Aliya outdoors in dappled light", accent: "#b9d9e8" },
  { name: "THE EDIT", note: "Outfits with intent", image: asset("photos/edit.jpg"), alt: "Aliya in a red jacket on a city street", accent: "#e5c95c" },
  { name: "THE SETUP", note: "Tech that earns its place", image: asset("photos/setup.jpg"), alt: "Aliya working on a laptop in a pink striped shirt", accent: "#d7b2c4" },
  { name: "THE OUTING", note: "Everyday, elevated", image: asset("photos/outing.jpg"), alt: "Aliya in a tunnel of lights", accent: "#a8cbd2" },
];

export type Clip = { id: string; title: string; src: string; poster: string; label: string };
export type Category = { id: string; name: string; blurb: string; clips: Clip[]; soonNote: string };

export const CATEGORIES: Category[] = [
  {
    id: "beauty",
    name: "Beauty",
    blurb: "Texture, application, and the real result.",
    soonNote: "",
    clips: [
      { id: "beauty-1", title: "Skincare, explained", src: asset("videos/beauty-1.mp4"), poster: asset("videos/beauty-1.jpg"), label: "Concept video · Not sponsored" },
      { id: "beauty-2", title: "Beauty device, tested", src: asset("videos/beauty-2.mp4"), poster: asset("videos/beauty-2.jpg"), label: "Concept video · Not sponsored" },
    ],
  },
  { id: "fashion", name: "Fashion", blurb: "Outfits styled for real days.", clips: [], soonNote: "Styling videos arriving soon" },
  { id: "lifestyle", name: "Lifestyle", blurb: "Products in a day that looks lived in.", clips: [], soonNote: "Lifestyle videos arriving soon" },
  { id: "tech", name: "Tech & Software", blurb: "Clear walkthroughs of tools that save time.", clips: [], soonNote: "Tech walkthroughs arriving soon" },
];
