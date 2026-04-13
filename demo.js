const http = require("http");
const fs = require("fs");

const server = http.createServer( (req,res) =>{

    // fs.open("file1.txt","w", () =>{
    //     console.log("file is created");
    // })

    // fs.writeFile("file1.txt","hi i am sebak mondal", ()=>{
    //     console.log("data insert complete");
    // })

    fs.readFile("file1.txt", "utf-8" ,(err,data) =>{
        if(err) throw err;
        console.log(data);
        data = data.trim();
        console.log(data.split(" ").length)
    })

    // fs.appendFile("file1.txt"," nodejs start", () =>{
    //     console.log("updated");
    // })
})

server.listen(1000,() =>{
    console.log("server is running on port 1000");
})