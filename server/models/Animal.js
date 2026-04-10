const mongoose = require('mongoose');

module.exports = mongoose.model('Animal', new mongoose.Schema({
  name:String,
  type:String,
  farmId:String
},{timestamps:true}));
