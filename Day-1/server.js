// let http=require('http')
// http.createServer().listen(4800)

// let http=require('http')
// http.createServer((request,response)=>
// {
//     response.write("<h1>Hello Node js</h1>")
//     response.end("Hello")
// }).listen(4800)

// // let http1=require('http')
// http.createServer((request,response)=>
// {
//     response.write("Hello JS")
//     response.end()
// }).listen(5800)


let http1=require('http')
http1.createServer((request,response)=>
{
    response.write("Hello its ManthanServer ") 
    response.end() // end ni karyu hase to load j thaya karse 
}).listen(4800) // port number 4800 broswer par localhost:4800 search nextworsk ma dekhase