const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
//require('dotenv').config();

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/').then(()=>console.log("Mongoose connected")).catch((err)=>console.log(error));

const Todo=mongoose.model('Todo',new mongoose.Schema({text:String,completed:Boolean}));

app.get('/api/todos', async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
  });
  
  app.post('/api/todos', async (req, res) => {
    const todo = new Todo({ text: req.body.text, completed: false });
    await todo.save();
    res.json(todo);
  });
  
  app.put('/api/todos/:id', async (req, res) => {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  });
  
  app.delete('/api/todos/:id', async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  });
  
  app.listen(5000, () => console.log('Server running on http://localhost:5000'));
  
