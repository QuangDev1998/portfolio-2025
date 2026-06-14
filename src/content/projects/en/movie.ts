import thumbnail from "../../../assets/thumbnails/movie.svg";

import type { ProjectContent } from "../../types";

export default {
  title: "Movie App",
  theme: "light",
  tags: ["react", "javascript", "css"],
  source: "https://github.com/QuangDev1998/DuAnMovie-Bc71-Nhom-Quang-Cong",
  description:
    "A movie ticket booking web app — browse films, view showtimes and pick seats.<br/><br/>Built with React, consuming a movie API for listings and handling the full booking flow.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Movie App",
        caption: "Preview coming soon",
      },
    },
  ],
} as const satisfies ProjectContent;
