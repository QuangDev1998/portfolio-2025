import thumbnail from "../../../assets/thumbnails/airbnb.jpg";

import type { ProjectContent } from "../../types";

export default {
  title: "Airbnb",
  theme: "light",
  tags: ["react", "javascript", "node", "css"],
  live: "https://airbnb-mq.vercel.app/",
  source: "https://github.com/QuangDev1998/LeMinhQuang-NodeJs46-Airbnb",
  description:
    "A full-stack Airbnb clone where users can browse listings, book rooms and manage their bookings.<br/><br/>I built the React front-end and the Node.js / Express REST API backed by a SQL database, including authentication and an admin dashboard.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Airbnb",
        caption: "Room booking app",
      },
    },
  ],
} as const satisfies ProjectContent;
