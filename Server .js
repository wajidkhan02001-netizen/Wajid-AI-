const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Hello! I am Wajid AI 🤖");
});

server.listen(3000, () => {
    console.log("Wajid AI is running!");
});
