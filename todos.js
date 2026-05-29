const express = require('express');
const Todo = require('../models/Todo');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes below are protected
router.use(protect);

// GET /api/todos - get all todos for logged in user
router.get('/', async (req, res) => {
  try {
    const filter = req.query.filter;
    let query = { user: req.user._id };

    if (filter === 'active') query.completed = false;
    if (filter === 'completed') query.completed = true;

    const todos = await Todo.find(query).sort({ createdAt: -1 });
    res.json({ todos });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch todos' });
  }
});

// POST /api/todos - create a new todo
router.post('/', async (req, res) => {
  try {
    const { text, priority } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Todo text is required' });
    }

    const todo = await Todo.create({
      user: req.user._id,
      text: text.trim(),
      priority: priority || 'medium'
    });

    res.status(201).json({ message: 'Todo created', todo });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create todo' });
  }
});

// PUT /api/todos/:id - update a todo
router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    const { text, completed, priority } = req.body;
    if (text !== undefined) todo.text = text.trim();
    if (completed !== undefined) todo.completed = completed;
    if (priority !== undefined) todo.priority = priority;

    await todo.save();
    res.json({ message: 'Todo updated', todo });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update todo' });
  }
});

// DELETE /api/todos/:id - delete a todo
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete todo' });
  }
});

// DELETE /api/todos - delete all completed todos
router.delete('/', async (req, res) => {
  try {
    await Todo.deleteMany({ user: req.user._id, completed: true });
    res.json({ message: 'Completed todos cleared' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to clear todos' });
  }
});

module.exports = router;
