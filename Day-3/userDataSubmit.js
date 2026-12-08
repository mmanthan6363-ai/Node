let querystring=require('querystring')
function userSubmit(req,res)
{

   let data=[]

        req.on("data",(chunk)=>
        {
            data.push(chunk)
        })

        req.on("end",()=>
    {
        let rowdata=Buffer.concat(data).toString()
        console.log(rowdata)

        let real=querystring.parse(rowdata)
        console.log(real)

        
        res.write(`<h1>Name:-`+real.name+`</h1>`)
        res.write(`<h1>Email:-`+real.email+`</h1>`)


        res.end()
    })

    
    
}

module.exports=userSubmit