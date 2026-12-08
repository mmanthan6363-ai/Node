function userform(req,res)
{
    res.write(`
        <form action="/submit" method="post">
            <input type="text" name="name" placeholder="Enter your Name">
            <input type="text" name="email" placeholder="Enter your Email">
            <button>Submit</button>
        </form>`)

        res.end()
}

module.exports=userform