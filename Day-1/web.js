// web.html ni file ne link kari


// let http=require('http')
// let fs=require('fs')

// http.createServer((req,res)=>
// {
//     fs.readFile('web.html','utf-8',(err,data)=>
//     {
//         if(err)
//         {
//             res.writeHead(500,{"Content-Type":"text/plain"})
//             res.write("Error")
//             res.end()
//             return
//         }
//         else
//         {
//             res.writeHead(200,{"Content-Type":"text/html"})
//             res.write(data)
//             res.end()
//         }
//     })
// }).listen(2600)

// let http=require('http')
// let fs=require('fs')
// http.createServer((req,res)=>
// {
//     fs.readFile("web.html","utf-8",(err,data)=>
//     {
//         if(err)
//         {
//             res.writeHead(500,{"Content-type":"text/plain"})
//             res.write("Error")
//             res.end()
//             return
//         }
//         else
//         {
//             res.writeHead(200,{"content-type":"text/html"})
//             res.write(data)
//             res.end()
//         }
//     })
// }).listen(2200)


let http=require('http')
let fs=require('fs')

http.createServer((req,res)=>
{
    fs.readFile("web.html","utf-8",(err,data)=>
    {
        if(err)
        {
            res.writeHead(500,{"content-type":"text/plain"})
            res.write("Error")
            res.end()
            return
        }
        else
        {
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })
}).listen(2100)