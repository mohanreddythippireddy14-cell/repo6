const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const html = () => fs.readFileSync(path.join(__dirname, "CogAIt.html"));
http
  .createServer((req, res) => {
    if (!["/", "/CogAIt.html"].includes(req.url)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end(html());
  })
  .listen(4173, "127.0.0.1");
