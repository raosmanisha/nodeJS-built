const express = require('express');
const app = express();

app.use(express.json());

let todoList = [];

app.post('/todo', (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'Request body is required' });
    }

    const todo = {
        id: req.body.id || `todo-${Date.now()}`,
        ...req.body
    };

    todoList.push(todo);
    res.status(201).json(todo);
});

app.get('/todo', (req, res) => {
    res.json(todoList);
});

app.put('/todo/modify/:id', (req, res) => {
    const id = req.params.id;
    const index = todoList.findIndex((todo) => String(todo.id) === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    // if (!req.body || Object.keys(req.body).length === 0) {
    //     return res.status(400).json({ error: 'Request body is required' });
    // }

    // todoList[index] = {
    //     ...todoList[index],
    //     ...req.body,
    //     id: todoList[index].id
    // };
    console.log(index);
   todoList= todoList.map((_,i)=>i===index?{...todoList[index],title:"pleas"}:todoList)

    res.json( todoList );
});

app.listen(8000, () => {
    console.log('Server is running on port 8000');
});

