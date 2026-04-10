const router = require('express').Router();
const Animal = require('../models/Animal');
const auth = require('../middleware/auth');

router.get('/', auth, async (req,res)=>{
  const data = await Animal.find({farmId:req.user.farmId});
  res.json(data);
});

router.post('/', auth, async (req,res)=>{
  const a = new Animal({...req.body, farmId:req.user.farmId});
  await a.save();
  res.json(a);
});

module.exports = router;
