let fs=require('fs')

// // fs.writeFileSync("apple.txt","This is a fruit") // file create kari and content apyu

// // fs.unlinkSync("apple.txt") // file delete karva

// // fs.appendFileSync("apple.txt"," and this is a good fruit")

let operation=process.argv[2]
let file=process.argv[3]
let content=process.argv[4]

if(operation=="write")
{
    

    console.log(operation,file,content)

    fs.writeFileSync(file+".txt",content)
}
else if(operation=="read")
{

    let data=fs.readFileSync(file+".txt","utf-8") // character string ma avse aetle utf-8

    console.log(data)
}
else if(operation=="append")
{
    let data=fs.appendFileSync(file+".txt",content)
    console.log(data)
}
else if(operation=="delete")
{
    fs.unlinkSync(file+".txt")
}




// // fs.writeFileSync("apple.txt","This is a Apple")

// // fs.unlinkSync("apple.txt")

// // fs.appendFileSync("apple.txt"," and this is a good food")

