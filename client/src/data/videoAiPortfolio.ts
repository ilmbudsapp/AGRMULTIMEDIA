/** AI-generated portfolio clips served from `client/public/Video Ai`. */
const BASE = "/Video Ai";

export type VideoAiClip = {
  id: string;
  src: string;
  poster: string;
  portrait?: boolean;
};

function asset(file: string): string {
  return encodeURI(`${BASE}/${file}`);
}

const TRAILER = "/Movie trailer";

function trailerAsset(file: string): string {
  return encodeURI(`${TRAILER}/${file}`);
}

/** AI movie trailers. 01 O Drumo Bizo Iriba stays first. */
export const MOVIE_TRAILER_AI_CLIPS: VideoAiClip[] = [
  {
    id: "o-drumo-bizo-iriba",
    src: trailerAsset("o-drumo-bizo-iriba.mp4"),
    poster: trailerAsset("posters/o-drumo-bizo-iriba.webp"),
  },
  {
    id: "duplicate",
    src: trailerAsset("duplicate.mp4"),
    poster: trailerAsset("posters/duplicate.webp"),
  },
  {
    id: "lombra-della-giungla",
    src: trailerAsset("lombra-della-giungla.mp4"),
    poster: trailerAsset("posters/lombra-della-giungla.webp"),
  },
  {
    id: "lultima-chiamata",
    src: encodeURI("/Video editing/lultima-chiamata.mp4"),
    poster: encodeURI("/Video editing/posters/lultima-chiamata.webp"),
  },
  { id: "13", src: asset("13.mp4"), poster: asset("posters/13.webp") },
  { id: "01", src: asset("01.mp4"), poster: asset("posters/01.webp") },
  { id: "02", src: asset("02.mp4"), poster: asset("posters/02.webp") },
];

/** Short AI clips marked for their own portfolio section. */
export const SHORT_AI_CLIPS: VideoAiClip[] = [
  {
    id: "streha-e-miresise",
    src: encodeURI("/Video editing/streha-e-miresise.mp4"),
    poster: encodeURI("/Video editing/posters/streha-e-miresise.webp"),
  },
  {
    id: "nje-bilete-nje-shprese",
    src: encodeURI("/Video editing/nje-bilete-nje-shprese.mp4"),
    poster: encodeURI("/Video editing/posters/nje-bilete-nje-shprese.webp"),
    portrait: true,
  },
  { id: "03", src: asset("03.mp4"), poster: asset("posters/03.webp") },
  { id: "05", src: asset("05.mp4"), poster: asset("posters/05.webp") },
  { id: "07", src: asset("07.mp4"), poster: asset("posters/07.webp") },
  { id: "08", src: asset("08.mp4"), poster: asset("posters/08.webp") },
  { id: "09", src: asset("09.mp4"), poster: asset("posters/09.webp") },
];

export const VIDEO_AI_CLIPS: VideoAiClip[] = [];
