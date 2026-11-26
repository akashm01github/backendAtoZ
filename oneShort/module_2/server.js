const http = require("http");

const server = http.createServer((req,res)=>{
    if(req.url == "/about"){
        res.end("Hello World! This is About Page")
    }
    else if(req.url == "/contact"){
        res.end("This is Contact Page")
    }
})

server.listen(3000,()=>{
    console.log("Server is Running on PORT:3000.......")
})