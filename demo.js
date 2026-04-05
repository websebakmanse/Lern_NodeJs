const http = require("http");

http.createServer((req, res) => {
    res.write("<h1> Welcome to NodeJs </h1> ");
     res.write("<h1> Hi i am Sebak Mondal </h1> ");
    res.end()
}).listen(5000)