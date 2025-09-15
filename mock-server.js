const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;
const TODOS_FILE = path.join(__dirname, 'public', 'api', 'todos.json');

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Helper function to read todos from JSON file
const readTodos = async () => {
  try {
    const data = await fs.readFile(TODOS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading todos file:', error);
    return { todos: [] };
  }
};

// Helper function to write todos to JSON file
const writeTodos = async (todos) => {
  try {
    const data = { todos };
    await fs.writeFile(TODOS_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing todos file:', error);
    return false;
  }
};

// GET /api/todos - Fetch all todos
app.get('/api/todos', async (req, res) => {
  try {
    console.log('📥 GET /api/todos - Fetching todos from JSON file');
    const data = await readTodos();
    res.json(data);
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// POST /api/todos - Save all todos (used for updates)
app.post('/api/todos', async (req, res) => {
  try {
    console.log('💾 POST /api/todos - Saving todos to JSON file');
    const { todos } = req.body;
    
    if (!Array.isArray(todos)) {
      return res.status(400).json({ error: 'Todos must be an array' });
    }
    
    const success = await writeTodos(todos);
    if (success) {
      res.json({ success: true, message: 'Todos saved successfully' });
    } else {
      res.status(500).json({ error: 'Failed to save todos' });
    }
  } catch (error) {
    console.error('Error saving todos:', error);
    res.status(500).json({ error: 'Failed to save todos' });
  }
});

// GET /api/health - Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Mock API server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock API server running on http://localhost:${PORT}`);
  console.log(`📁 Todos stored in: ${TODOS_FILE}`);
  console.log(`🔗 API endpoints:`);
  console.log(`   GET  /api/todos - Fetch all todos`);
  console.log(`   POST /api/todos - Save all todos`);
  console.log(`   GET  /api/health - Health check`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down mock API server...');
  process.exit(0);
});
