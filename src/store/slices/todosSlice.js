import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock API functions - Simulating API calls with delays and JSON file storage
const API_BASE_URL = 'http://localhost:3001/api'; // Mock API server endpoint

// Helper functions for JSON file storage simulation
const saveToJsonStorage = async (todos) => {
  try {
    // Simulate saving to a JSON file via API
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ todos }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to save todos to JSON storage');
    }
    
    return await response.json();
  } catch (error) {
    // Fallback to localStorage if API fails
    console.warn('API unavailable, falling back to localStorage:', error);
    localStorage.setItem('redux-toolkit-todos', JSON.stringify(todos));
    return { success: true };
  }
};

const loadFromJsonStorage = async () => {
  try {
    // Simulate loading from a JSON file via API
    const response = await fetch(`${API_BASE_URL}/todos`);
    
    if (!response.ok) {
      throw new Error('Failed to load todos from JSON storage');
    }
    
    const data = await response.json();
    return data.todos || [];
  } catch (error) {
    // Fallback to localStorage if API fails
    console.warn('API unavailable, falling back to localStorage:', error);
    const stored = localStorage.getItem('redux-toolkit-todos');
    return stored ? JSON.parse(stored) : [];
  }
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Async thunk to fetch todos
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await delay(1000);
      
      // Simulate occasional API failure for demonstration
      if (Math.random() < 0.1) {
        throw new Error('Simulated API error - please try again');
      }
      
      const todos = await loadFromJsonStorage();
      
      // If no todos in storage, return some mock data
      if (todos.length === 0) {
        const mockTodos = [
          { 
            id: 1, 
            title: 'Learn Redux Toolkit', 
            completed: false, 
            createdAt: new Date().toISOString(),
            quote: {
              content: "The way to get started is to quit talking and begin doing.",
              author: "Walt Disney"
            }
          },
          { 
            id: 2, 
            title: 'Build Todo App', 
            completed: false, 
            createdAt: new Date().toISOString(),
            quote: {
              content: "Innovation distinguishes between a leader and a follower.",
              author: "Steve Jobs"
            }
          },
          { 
            id: 3, 
            title: 'Master Async Thunks', 
            completed: true, 
            createdAt: new Date().toISOString(),
            quote: {
              content: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
              author: "Winston Churchill"
            }
          },
        ];
        await saveToJsonStorage(mockTodos);
        return mockTodos;
      }
      
      return todos;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Helper function to get a random quote
const getRandomQuote = () => {
  const quotes = [
    "The way to get started is to quit talking and begin doing.",
    "Don't be afraid to give up the good to go for the great.",
    "Innovation distinguishes between a leader and a follower.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "The only way to do great work is to love what you do.",
    "If you really look closely, most overnight successes took a long time.",
    "Life is what happens to you while you're busy making other plans.",
    "The way I see it, if you want the rainbow, you gotta put up with the rain.",
    "It is during our darkest moments that we must focus to see the light.",
    "The only impossible journey is the one you never begin.",
    "In the middle of difficulty lies opportunity.",
    "Believe you can and you're halfway there.",
    "The future depends on what you do today.",
    "Success is walking from failure to failure with no loss of enthusiasm."
  ];
  
  const authors = [
    "Walt Disney", "John D. Rockefeller", "Steve Jobs", "Eleanor Roosevelt", 
    "Winston Churchill", "Steve Jobs", "Steve Jobs", "John Lennon",
    "Dolly Parton", "Aristotle", "Tony Robbins", "Albert Einstein",
    "Theodore Roosevelt", "Mahatma Gandhi", "Winston Churchill"
  ];
  
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return {
    content: quotes[randomIndex],
    author: authors[randomIndex]
  };
};

// Async thunk to add a new todo
export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async (todoText, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await delay(500);
      
      // Simulate occasional API failure
      if (Math.random() < 0.05) {
        throw new Error('Failed to add todo - please try again');
      }
      
      // Get a random quote for this todo
      const randomQuote = getRandomQuote();
      
      const newTodo = {
        id: Date.now(),
        title: todoText,
        completed: false,
        createdAt: new Date().toISOString(),
        quote: randomQuote, // Add the random quote to the todo
      };
      
      // Save to JSON storage
      const currentTodos = await loadFromJsonStorage();
      const updatedTodos = [...currentTodos, newTodo];
      await saveToJsonStorage(updatedTodos);
      
      return newTodo;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk to update a todo
export const updateTodo = createAsyncThunk(
  'todos/updateTodo',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await delay(300);
      
      // Simulate occasional API failure
      if (Math.random() < 0.05) {
        throw new Error('Failed to update todo - please try again');
      }
      
      const currentTodos = await loadFromJsonStorage();
      const todoIndex = currentTodos.findIndex(todo => todo.id === id);
      
      if (todoIndex === -1) {
        throw new Error('Todo not found');
      }
      
      const updatedTodo = {
        ...currentTodos[todoIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      
      const updatedTodos = [...currentTodos];
      updatedTodos[todoIndex] = updatedTodo;
      await saveToJsonStorage(updatedTodos);
      
      return updatedTodo;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk to delete a todo
export const deleteTodo = createAsyncThunk(
  'todos/deleteTodo',
  async (id, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await delay(300);
      
      // Simulate occasional API failure
      if (Math.random() < 0.05) {
        throw new Error('Failed to delete todo - please try again');
      }
      
      const currentTodos = await loadFromJsonStorage();
      const updatedTodos = currentTodos.filter(todo => todo.id !== id);
      await saveToJsonStorage(updatedTodos);
      
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  lastFetch: null,
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearTodos: (state) => {
      state.items = [];
      state.lastFetch = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch todos
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.lastFetch = new Date().toISOString();
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add todo
      .addCase(addTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update todo
      .addCase(updateTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(todo => todo.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete todo
      .addCase(deleteTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(todo => todo.id !== action.payload);
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearTodos } = todosSlice.actions;
export default todosSlice.reducer;
