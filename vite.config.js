import { business as b } from "./src/config.js";
export default {
  plugins: [
    {
      name: "metadata",
      transformIndexHtml(html) {
        const title = "Gasista en " + b.city + " | " + b.name;
        return html
          .replaceAll("%TITLE%", title)
          .replaceAll("%AREA%", b.zone)
          .replace("%OG%", b.url.replace(/\/$/, "") + "/og.jpg");
      },
    },
  ],
};
