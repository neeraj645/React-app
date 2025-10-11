const {  getAllTodos,
    createTodo,
    updateTodo,
    deleteTodo} = require('../controllers/todo');

const router = require('express').Router();

router.get('/todos', getAllTodos);
router.post('/todos', createTodo);
router.put('/todos/:id', updateTodo);
router.delete('/todos/:id', deleteTodo);

module.exports = router;