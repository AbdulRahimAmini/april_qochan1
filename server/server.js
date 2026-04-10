const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// DB
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongo Connected"))
.catch(err=>console.log(err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/animals', require('./routes/animals'));

// Serve frontend
app.use(express.static(path.join(__dirname,'../client')));
app.get('*',(req,res)=>{
  res.sendFile(path.join(__dirname,'../client/index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>console.log("Server running on "+PORT));
