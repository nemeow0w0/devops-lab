// D3 drill: tiny HTTP server, no npm packages needed
const http = require("node:http");
const os = require("node:os");

const port = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("ok\n");
    return;
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      hostname: os.hostname(),
      uid: process.getuid(),
      time: new Date().toISOString(),
    }) + "\n"
  );
});

server.listen(port, () => console.log(`listening on ${port}`));
