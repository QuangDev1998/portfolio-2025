import thumbnailAirbnb from "../../../assets/thumbnails/airbnb.jpg";
import thumbnailMovie from "../../../assets/thumbnails/movie.svg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Airbnb",
    slug: "airbnb",
    thumbnail: thumbnailAirbnb,
    description: "Ứng dụng đặt phòng fullstack",
  },
  {
    title: "Movie App",
    slug: "movie",
    thumbnail: thumbnailMovie,
    description: "Web đặt vé xem phim",
  },
] as const satisfies ProjectPreview[];
