const express=require('express');
const app=express();

let user=[];

app.post('/create',(req,res)=>{
    user.push({id:Math.random(),Name:"s name"});
    //user.push(req.body);
    res.json(user);
    res.send("user added");
})

app.get('/user',(req,res)=>{
    console.log(user);
res.json(user);
})

app.listen(5000,()=>{
    console.log("port is running on 5000");
})