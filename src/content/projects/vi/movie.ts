import thumbnail from "../../../assets/thumbnails/movie.svg";

import type { ProjectContent } from "../../types";

export default {
  title: "Movie App",
  theme: "light",
  tags: ["react", "javascript", "css"],
  source: "https://github.com/QuangDev1998/DuAnMovie-Bc71-Nhom-Quang-Cong",
  description:
    "Web đặt vé xem phim — xem phim, lịch chiếu và chọn ghế.<br/><br/>Xây bằng React, dùng API phim cho danh sách và xử lý toàn bộ luồng đặt vé.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: thumbnail,
        alt: "Movie App",
        caption: "Ảnh sẽ cập nhật sau",
      },
    },
  ],
} as const satisfies ProjectContent;
