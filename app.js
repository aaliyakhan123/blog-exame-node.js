const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const articleRoutes = require('./routes/article');
const commentRoutes = require('./routes/comment');

const app = express();


mongoose.connect('mongodb://127.0.0.1:27017/blogProject')
.then(()=>{
    console.log('MongoDB Connected');
})
.catch((err)=>{
    console.log(err);
});


app.set('view engine','ejs');


app.use(bodyParser.urlencoded({extended:true}));
app.use(cookieParser());
app.use(express.static('public'));


app.use('/',authRoutes);
app.use('/',articleRoutes);
app.use('/',commentRoutes);


app.get('/',(req,res)=>{
    res.redirect('/login');
});


app.listen(9000,()=>{
    console.log('Server Running On Port 9000');
});

