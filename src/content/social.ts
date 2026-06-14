export const social = [
  { url: "mailto:leminhquangdev@gmail.com", name: "mail" },
  { url: "https://github.com/QuangDev1998", name: "github" },
  { url: "https://www.facebook.com/minh.quang.42329/", name: "facebook" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" | "facebook" }[];
