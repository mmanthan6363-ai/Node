// let http=require('http')
// http.createServer((req,res)=>
// {
//     res.writeHead(200,{"content-type":"text/html"})
//     console.log(req.url)

//     if(req.url=="/")
//     {
//         res.write(`
//         <form action="/submit" method="post" >
//         <input type="text" placeholder="Enter your name" name="name">
//         <input type="text" placeholder="Enter your email" name="email">
//         <button>Submit</button>
//         </form>`)
//         res.end()
//     }
//     else if(req.url=="/submit")
//     {
//         res.write("Data Submitted")
//         res.end()
//     }
    
// }).listen(3200)

let http=require('http')
let fs=require('fs')


http.createServer((req,res)=>
{
    fs.readFile("form.html","utf-8",(err,data)=>
    {
        if(err)
        {
            res.writeHead(500,{"Content-Type":"text/plain"})
            res.write("Error")
            res.end()
            return
        }
        if(req.url=="/")
    {
        res.write(data)
    }
    else if(req.url=="/submit")
    {
        res.write("Data Submit")
        res.end()
    }
    })
    
    
}).listen(900)

