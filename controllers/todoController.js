// Our fake database — an array of todo objects
let todos = [];
let nextId = 1;

// GET /todos → return all todos
const getAllTodos = (req, res) => {
  res.status(200).json(todos);
};

// GET /todos/:id → return one todo by id
const getTodoById = (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.status(200).json(todo);
};

// POST /todos → create a new todo
const createTodo = (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newTodo = {
    id: nextId++,
    title,
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
};

// PUT /todos/:id → update a todo
const updateTodo = (req, res) => {
  const id = parseInt(req.params.id);
  const todoIndex = todos.findIndex(t => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const { title, completed } = req.body;

  // Only update fields that were sent
  if (title !== undefined) todos[todoIndex].title = title;
  if (completed !== undefined) todos[todoIndex].completed = completed;

  res.status(200).json(todos[todoIndex]);
};

// DELETE /todos/:id → delete a todo
const deleteTodo = (req, res) => {
  const id = parseInt(req.params.id);
  const todoIndex = todos.findIndex(t => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todos.splice(todoIndex, 1);
  res.status(200).json({ message: 'Todo deleted successfully' });
};

module.exports = { getAllTodos, getTodoById, createTodo, updateTodo, deleteTodo };