
//fetch data 

let http=require('http')
let fs=require('fs')
let querystring=require('querystring')


http.createServer((req,res)=>
{   
    fs.readFile("form.html","utf-8",(err,data)=>
    {
        if(err)
        {
            res.writeHead(500,{"content-type":"text/plain"})
            res.write("Error")
            res.end()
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
                let d=[]
                req.on("data",(c)=>
                {
                    d.push(c)
                })

                req.on("end",()=>
                {
                    let rowdata=Buffer.concat(d).toString()
                    console.log(rowdata)

                    let realname=querystring.parse(rowdata)
                    console.log(realname)


                    res.writeHead(200,{"content-type":"text/html"})

                    res.write("<h1>Name:"+realname.name+"</h1>")
                    res.write("<h1>Email:"+realname.email+"</h1>")


                    //synochome thi file creted kari
                    // let s="My name is "+realname.name + " and Email is " + realname.email
                    // console.log(s)

                    // fs.writeFileSync(realname.name+".txt",s)
                    // console.log("file created")


                    //Asynochome thi file creted kari

                    let s="My name is " + realname.name + " and Email is " + realname.email
                    console.log(s)

                    fs.writeFile(realname.name+ ".txt",s,'utf-8',(err)=>
                    {
                        if(err)
                        {
                            res.write("Err")
                            res.end();
                        }
                        else
                        {
                            console.log("file created")
                        }
                    })
                    res.end()
                })
            }
        }
    })

}).listen(2700)