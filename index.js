let http = require("http")
let url = require("url")

http.createServer((req, res) => {
 
    let parseURL = url.parse(req.url, true)
    if (parseURL === "/add") {
        const a = Number(parseURL.query.a)
        const b = Number(parseURL.query.b)
        const sum = a + b
        res.writeHead(200, { "Content-Type": "text/plain" })
        
        res.end(JSON.stringify({
            result: sum
        }));
    }
})
sever.listen(3000)