const http = require("http");
// const fs = require("fs");
// const url = require("url");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    return res.send("Hello From Home Page");
});

app.get('/about', (req, res) => {
    return res.send(`Hello ${req.query.name}`);
})

// function myHandler(req, res){
//     const log = `${Date.now()}: ${req.url} New Req Recevied\n`;
//     const myUrl = url.parse(req.url, true);
//     // console.log(myUrl);
//     fs.appendFile('log.txt', log, (err, data) => {
//         switch(myUrl.pathname){
//             case '/': 
//                 if(req.method === "GET")  res.end("HoemPage");
//             break;
//             case '/about': 
//             const username = myUrl.query.myname 
//             res.end(`Hi, ${username}`);
//             break;
//             case '/signup': 
//                 if (req.method === "GET") res.end("This is a signup Form")
//                 else if(req.method === "POST"){
//                 //db query
//                 req.end("Success");
//                 }
//             default: 
//             res.end("404 NOT FOUND");
//         }
//     });
// }

app.listen(8000, () => console.log("Server Started!"));

// const myServer = http.createServer(app);

// myServer.listen(8000, () => console.log("Server Started!"));
