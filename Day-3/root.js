let http=require('http')
const user = require('./userForm')
let data=require('./userDataSubmit')


http.createServer((req,res)=>
{
    res.writeHead(200,{"content-type":"text/html"})

    if(req.url==="/")
    {
        user(req,res)
        
    }
    else if(req.url==="/submit")
    {
        data(req,res)
    }
    
    
}).listen(3300)