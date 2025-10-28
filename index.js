const express = require('express')
const app= express()
const port=process.env.port ||3300
const dotenv= require('dotenv')
dotenv.config()
const ejs=require('ejs')
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:true}))
const mongoose=require('mongoose')
const URI =process.env.url
mongoose.connect(URI)
.then(()=>{
    console.log('conected')
})
.catch((err)=>{
    console.log('not connected')
})


const userProp =new mongoose.Schema({
    username:{type:String, required:true},
    phonenumber:{type:Number, required:true},
    usermail:{type:String, required:true},
    userpassword:{type:String,required:true}
})

const userModel=mongoose.model('users', userProp)

app.post('/',(req ,res)=>{
    // console.log(req.body);
    const {username,phonenumber,usermail,userpassword}=req.body
    let newUser = new userModel(req.body)
    newUser.save()
    .then(()=>{
        console.log('success')
        res.redirect('/ope')
    })
    .catch(()=>{
        console.log('error');
        
    })
    

    
})


app.get ('/' ,(req, res)=>{
    res.render('index')
})
app.get('/ope',(req, res)=>{
    res.render('ope')
})




app.listen(port,(err)=>{
    if(err){
        console.log('error')
    }else{
        console.log('pass')
    }
})