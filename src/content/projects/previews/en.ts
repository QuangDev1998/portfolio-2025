import thumbnailAirbnb from "../../../assets/thumbnails/airbnb.jpg";
import thumbnailMovie from "../../../assets/thumbnails/movie.svg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Airbnb",
    slug: "airbnb",
    thumbnail: thumbnailAirbnb,
    description: "Full-stack room booking app",
  },
  {
    title: "Movie App",
    slug: "movie",
    thumbnail: thumbnailMovie,
    description: "Movie booking web app",
  },
] as const satisfies ProjectPreview[];
