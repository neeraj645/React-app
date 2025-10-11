const Todo = require('../models/todo');

const getAllTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        res.status(200).json(todos);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createTodo = async (req, res) => {
    // console.log(req.body);
    const todo = new Todo({
        title: req.body.text,
        completed: req.body.completed || false
    }); 

    try {
        const newTodo = await todo.save();
        res.status(201).json(newTodo);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (todo == null) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        if (req.body.title != null) {
            todo.title = req.body.title;
        }
        if (req.body.done != null) {
            todo.done = req.body.done;
        }

        const updatedTodo = await todo.save();
        res.status(200).json(updatedTodo);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (todo == null) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        await todo.deleteOne();
        res.status(200).json({ message: 'Todo deleted' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllTodos,
    createTodo,
    updateTodo,
    deleteTodo
};