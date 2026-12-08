// let http=require('http')
// let age=19
// let server=http.createServer((req,resp)=>
// {
//     resp.setHeader("Content-Type","text/html") // beacuae html nu content joye
//    resp.write(`<h2>`+age+`</h2>`)
//    resp.write(`<h2>`+new Date()+`</h2>`)
//     resp.end()
//     process.exit() // searver close karva
// })
// server.listen(5000)


let http=require('http')
let age=20
http.createServer((req,res)=>
{
    res.setHeader("Content-Type","text/html")
    res.write(`<h2>`+age+`</h2>`)
    res.write(`<h2>`+new Date()+`</h2>`)
    res.end()
    // process.exit()
    
}).listen(4000)