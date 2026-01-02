 const express  = require('express');
 const app = express();
 const mongoose = require('mongoose');
 const bodyParser = require('body-parser');

 app.use(bodyParser.json());

//  mongoose.connect('mongodb://localhost:27017/users'
//    ).then(() => {
    
//     console.log('Connected to MongoDB');
//   }).catch((err) => {
//     console.error('Error connecting to MongoDB:', err);
//   });

mongoose.connect('mongodb://mongo:27017/users'
   ).then(() => {
    
    console.log('Connected to MongoDB');
  }).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });

  const userSchema = new mongoose.Schema({
    name : String,
    email : String

  });

  const User = mongoose.model('User',userSchema);

  app.get('/users',async(req,res)=>{
    const users = await User.find();
    res.json(users);
  })

  app.post('/users', async (req,res) => {
    
    const {name,email} = req.body;
    
    try{
      const user = new User({name,email});
      await user.save();
      res.status(201).json(user);

    }catch(err){
       console.error("Error creating user:", err);
       res.status(500).json({error: 'Internal Server Error'});
    }
      
  });



 const port = 3000;
 
  app.get('/',(req,res)=>{
    res.send('User Service is running');
  })

  app.listen(port,()=>{
    console.log(`App is ruunning on port ${port}`)
  })