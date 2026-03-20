const express=require('express')
const app=express();
app.use(express.json())

app.listen(3000,()=>{
    console.log("listening server 3000")
})
// let users=[
//     { id:1,username:"ravi"},
//     { id:2,username:"Kiran"}
// ]
app.get('/',(req,res)=>{
   res.send("hi there")
})
//middleware
function addUserMiddleware(req,res,next){
   req.user="Guest"
   next()
}
app.get('/welcome',addUserMiddleware,(req,res)=>{
    res.send(`<h1> Welcome ${req.user}!`)
})
// app.get('/users',(req,res)=>{
//     res.json(users)
// })

// app.post('/users',(req,res)=>{
//     const {username}=req.body;
//     const newUser={id:users.length+1,username}
//     users.push(newUser)
//     res.status(201).json(newUser)

// })
// app.get('/users/:id',(req,res)=>{
//     const userId=parseInt(req.params.id)
//     const user=users.find(u=>u.id===userId)
//     if(!user){
//         return res.status(404).json({message:"user not found"});
//     }
//     res.json(user)
// })