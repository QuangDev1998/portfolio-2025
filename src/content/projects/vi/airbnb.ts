import thumbnail from "../../../assets/thumbnails/airbnb.jpg";

import type { ProjectContent } from "../../types";

export default {
  title: "Airbnb",
  theme: "light",
  tags: ["react", "javascript", "node", "css"],
  live: "https://airbnb-mq.vercel.app/",
  source: "https://github.com/QuangDev1998/LeMinhQuang-NodeJs46-Airbnb",
  description:
    "Bản clone Airbnb fullstack — người dùng xem danh sách phòng, đặt phòng và quản lý đơn đặt.<br/><br/>Mình xây front-end React và REST API Node.js / Express với cơ sở dữ liệu SQL, gồm xác thực người dùng và trang quản trị.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Airbnb",
        caption: "Ứng dụng đặt phòng",
      },
    },
  ],
} as const satisfies ProjectContent;
