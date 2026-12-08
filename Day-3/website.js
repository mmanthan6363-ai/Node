
let fs=require('fs')
let http=require('http')

http.createServer((req,res)=>
{
    if(req.url=="/")
    {
        fs.readFile("web.html","utf-8",(error,data)=>
{
    if(error)
    {
        res.writeHead(500,{"content-type":"text/plain"})
        res.write("Error")
        res.end();
        return
    }
    else
    {
        res.writeHead(500,{"content-type":"text/html"})
        res.write(data)
        res.end()
    }

})
    }
    else if(req.url=="/about")
    {
        fs.readFile("about.html","utf-8",(error,data)=>
{
    if(error)
    {
        res.writeHead(500,{"content-type":"text/plain"})
        res.write("Error")
        res.end();
        return
    }
    else
    {
        res.writeHead(500,{"content-type":"text/html"})
        res.write(data)
        res.end()
    }

})
    }
    else if(req.url=="/contact")
    {
        fs.readFile("contact.html","utf-8",(error,data)=>
{
    if(error)
    {
        res.writeHead(500,{"content-type":"text/plain"})
        res.write("Error")
        res.end();
        return
    }
    else
    {
        res.writeHead(500,{"content-type":"text/html"})
        res.write(data)
        res.end()
    }

})
    }

}).listen(3100)