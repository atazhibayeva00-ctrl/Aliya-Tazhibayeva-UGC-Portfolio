# Aliya Tazhibayeva – UGC Portfolio

A single-page portfolio for Aliya Tazhibayeva (San Francisco UGC creator, @its_aliya_kz on Instagram and TikTok) to win paid brand collaborations.

## Run & Operate
- `pnpm --filter @workspace/portfolio run dev` – dev server (uses PORT and BASE_PATH from the artifact)
- `pnpm --filter @workspace/portfolio run build` – static build to `artifacts/portfolio/dist`

## Where things live
- `artifacts/portfolio/src/content.ts` – all personal content: email, social links, profile cards, video categories and clips
- `artifacts/portfolio/public/videos/` – H.264 MP4s plus JPG posters; `public/photos/` – cropped card photos
- `src/components/` – GildedLotusPreloader (skippable ~6s opening), ProfileCard (tap to switch), VideoCard (hover/click playback)

## Product notes
- Beauty has 2 supplied videos (unedited, labelled "Concept video · Not sponsored"); Fashion, Lifestyle and Tech show coming-soon states.
- To add a video: drop the MP4 and poster in `public/videos/` and add a clip to its category in `content.ts`.
- To enable the email button: set `CREATOR.email` in `content.ts`. Until then the page says "Email coming soon" and the contact button opens Instagram.
- No brand-partners section, no invented testimonials or results.
