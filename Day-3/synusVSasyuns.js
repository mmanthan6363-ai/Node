// Exmaple of Java script:-

// Syuncs

// console.log("Apple1")
// console.log("Apple2")
// console.log("Apple3")


// Asyunces:-

// console.log("Apple1")

// setTimeout(()=>
// {
//     console.log("Apple2")
// },2000)


// console.log("Apple3")



// Exmple in Node js


//Asynsc

let fs=require('fs')

// fs.readFile("synusVSasyuns.txt","utf-8",(err,data)=>
// {
//     if(err)
//     {
//         return
//     }
//     else
//     {
//         console.log(data)
//     }
// })

// console.log("Hello")


//Syunc:-


let data=fs.readFileSync("synusVSasyuns.txt","utf-8");
console.log(data)

console.log("Hello")


