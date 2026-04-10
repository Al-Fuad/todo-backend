const express = require('express');
const todoRoutes = require('./routes/todos');

const app = express();
const PORT = 3001;

app.use(express.json());

app.use('/todos', todoRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Todo API is running!' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});