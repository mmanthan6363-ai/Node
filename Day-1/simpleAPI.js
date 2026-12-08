// let http=require('http')

// let userdata=[
//     {
//         name:"manthan",
//         age:20,
//         email:"manthan@gmail.com"
//     },
//     {
//         name:"samar",
//         age:19,
//         email:"samar@gmail.com"
//     },
//     {
//         name:"abhay",
//         age:11,
//         email:"abhay@gmail.com"
//     }
// ]
// http.createServer((req,res)=>
// {
//     res.setHeader("Content-Type","application/json")
//     res.write(JSON.stringify(userdata))
//     res.end()
// }).listen(3000)


let http1=require('http')


// array of object userdata chhe JSON ma 
let userdata=[
    {
        name:"manthan",
        age:20,
        email:"manthan@gmail.com"
    },
    {
        name:"samar",
        age:19,
        email:"samar@gmail.com"
    },
    {
        name:"abhay",
        age:11,
        email:"abhay@gmail.com"
    }
]
http1.createServer((req,res)=>
{
    res.setHeader("Content-Type","application/json") // header set karvu
    res.write(JSON.stringify(userdata)) 
    res.end()
}).listen(2000)  

//thunder api thi check karyu