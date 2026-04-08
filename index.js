const http = require("http");
const fs = require("fs")
const path = require("path");

const server = http.createServer((req, res) => {
    let filepath;

    if(req.url === "/") {
        filepath = path.join(__dirname, "index.html")
    } else if(req.url === "/about") {
        filepath = path.join(__dirname, "about.html")
    } else if(req.url === "/contact-me") {
        filepath = path.join(__dirname, "contact-me.html")
    } else {
        filepath = path.join(__dirname, "404.html")
    }

    fs.readFile(filepath, (err, data) => {
        if(err) {
            res.writeHead(500)
            res.end("Server error")
            return
        }
        res.writeHead(200, {"Content-Type" : "text/html"})
        res.end(data)
    })
});

server.listen(8080, () => {
    console.log("Server running on port 8080");
})