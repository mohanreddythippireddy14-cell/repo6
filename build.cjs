const fs = require("node:fs");
const read = (file) => fs.readFileSync(file, "utf8");
const html = read("index.html")
  .replace(
    '<link rel="stylesheet" href="style.css">',
    () =>
      "<style>" +
      read("style.css").replace(
        "classroom.png",
        "data:image/png;base64," +
          fs.readFileSync("classroom.png").toString("base64"),
      ) +
      "</style>",
  )
  .replace(
    /<script src="(art|app).js"><\/script>/g,
    (_, name) => "<script>" + read(name + ".js") + "</script>",
  );
fs.writeFileSync("CogAIt.html", html);
