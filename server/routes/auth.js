const router = require('express').Router();
const jwt = require('jsonwebtoken');

router.post('/login',(req,res)=>{
  const {username,password} = req.body;

  if(username==='admin' && password==='admin123'){
    const token = jwt.sign({farmId:'demoFarm'}, 'secret123');
    return res.json({token});
  }

  res.status(400).json({msg:'invalid'});
});

module.exports = router;
