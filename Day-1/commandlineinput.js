// let arg=process.argv
// console.log("-------",arg[3])




// let arg = process.argv;

// let port = Number(arg[2]);

// let http = require('http');

// let server = http.createServer((req, res) => {
//     res.write("Testing input from CMD");
//     res.end();
// });

// server.listen(port, () => {
//     console.log(`Server running at http://localhost:${port}`);
// });


// let arg=process.argv
// let port=arg[2]

// let http=require('http')
// http.createServer((req,res)=>
// {
//     res.write("Testing input  from CMD")
//     res.end()
// }).listen(port)



// get input from cmd

let para=process.argv
let port=para[2]

let http=require('http')
http.createServer((req,res)=>
{
    res.write("Testing input from CMD")
    res.end()
}).listen(port)
