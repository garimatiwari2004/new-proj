// 

const express=require("express")
const app=express()
function logger(req,res,next){
    console.log("Middleware hit")
    next()
}


app.use(express.json())

app.get("/",(req,res)=>{
    res.send("hji")
})
app.get("/hi1",logger,(req,res)=>{
    res.send("hi2")
})
app.get("/hi2",(req,res)=>{
    res.send("hi3")
})
app.get("/hi3",(req,res)=>{
    res.send("hi4")
})

app.listen(4010)