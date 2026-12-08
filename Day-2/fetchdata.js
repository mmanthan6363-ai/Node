let http=require('http')
let fs=require('fs')
// let querystring=require('querystring')
let querystring=require('querystring')



http.createServer((req,res)=>
{
    fs.readFile("form.html","utf-8",(err,data)=>
    {
        if(err)
        {
            res.writeHead(500,{"Content-type":"text/plain"})
            res.write("Error")
            res.end()
            return
        }
        else
        {
            if(req.url=="/")
            {
                res.write(data)
                res.end()
            }
            else if(req.url=="/submit")
            {
                // let data=[]
                // req.on("data",(chunk)=>
                // {
                //     data.push(chunk)
                // });

                // req.on("end",()=>
                // {
                //     let rawdata=Buffer.concat(data).toString()
                //     console.log(rawdata)
                //     let readdata=querystring.parse(rawdata)
                //     console.log(readdata)
                //     res.end()
                // })

                let data=[]
                req.on("data",(chunk)=>
                {
                    data.push(chunk)
                });

                req.on("end",()=>
            {
                let rowdata=Buffer.concat(data).toString() // array ma store thayela data chunk sathe jode chhe
                console.log(rowdata)

                let readdata=querystring.parse(rowdata) // object ma convert kare chhe
                // console.log(readdata)
               res.writeHead(200,{"Content-type":"text/html"})
               res.write("<h1>Name:"+readdata.name+"</h1>")
               res.write("<h1>Email:"+readdata.email+"</h1>")
                res.end()
            })
            }
        }
    })
}).listen(500)