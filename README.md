# Redux Toolkit Todo App

A modern React Todo application built with Redux Toolkit, demonstrating async thunks, state management, and localStorage persistence.

## Features

- ✅ **Redux Toolkit Integration**: Uses `createSlice` and `createAsyncThunk` for state management
- 🔄 **Async Thunks**: Simulates API calls with delays and error handling
- 💾 **JSON File Storage**: Persists todos in a JSON file via mock API server
- 💬 **Inspirational Quotes**: Integrated random quotes API for motivation
- 🎨 **Theme Toggle**: Light and dark mode support
- 📱 **Responsive Design**: Works on desktop and mobile devices
- ⚡ **Real-time Updates**: Optimistic updates with error handling
- 🎯 **TypeScript Ready**: Structured for easy TypeScript migration
- 🚀 **Mock API Server**: Express server for realistic API simulation
- 🌐 **External APIs**: Demonstrates real API integration with multiple free services

## Redux Toolkit Concepts Demonstrated

### 1. Store Configuration
- Centralized store with multiple slices
- Redux DevTools integration
- Middleware configuration

### 2. Slices
- **todosSlice**: Manages todo items with async thunks
- **uiSlice**: Handles UI state (theme, notifications, modals)
- **userSlice**: Manages user authentication and preferences

### 3. Async Thunks
- `fetchTodos`: Loads todos from localStorage with simulated API delay
- `addTodo`: Adds new todo with optimistic updates
- `updateTodo`: Updates existing todos (complete/incomplete, edit)
- `deleteTodo`: Removes todos with confirmation
- `fetchQuote`: Fetches inspirational quotes from external API
- `fetchPosts`, `fetchUsers`, `fetchCatFact`, `fetchDogImage`: Additional external API examples

### 4. Error Handling
- Simulated API failures for demonstration
- User-friendly error messages
- Retry functionality

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start both the mock API server and React app:
   ```bash
   npm run dev
   ```
   
   Or start them separately:
   ```bash
   # Terminal 1 - Start mock API server
   npm run mock-server
   
   # Terminal 2 - Start React app
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser
5. The mock API server runs on [http://localhost:3001](http://localhost:3001)

## Project Structure

```
src/
├── components/
│   ├── AddTodoForm.js      # Form for adding new todos
│   ├── TodoList.js         # List container component
│   ├── TodoItem.js         # Individual todo item
│   ├── Header.js           # App header with theme toggle
│   ├── LoadingSpinner.js   # Loading state component
│   ├── ErrorMessage.js     # Error display component
│   └── EmptyState.js       # Empty state component
├── store/
│   ├── index.js            # Store configuration
│   └── slices/
│       ├── todosSlice.js   # Todos state and async thunks
│       ├── uiSlice.js      # UI state management
│       └── userSlice.js    # User state management
├── App.js                  # Main app component
├── App.css                 # App-specific styles
├── index.js                # App entry point
└── index.css               # Global styles
public/
└── api/
    └── todos.json          # JSON file for todo storage
mock-server.js              # Express mock API server
```

## Key Redux Toolkit Features Used

### createSlice
```javascript
const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    // Handle async thunk states
  }
});
```

### createAsyncThunk
```javascript
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (_, { rejectWithValue }) => {
    try {
      await delay(1000); // Simulate API delay
      const todos = loadFromStorage();
      return todos;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

### useSelector and useDispatch
```javascript
const { items: todos, loading, error } = useSelector((state) => state.todos);
const dispatch = useDispatch();

// Dispatch async thunk
dispatch(fetchTodos());
```

## Learning Points

1. **Async Thunks**: Learn how to handle asynchronous operations with proper loading states
2. **Error Handling**: See how to manage API errors and provide user feedback
3. **State Structure**: Understand how to organize state across multiple slices
4. **Optimistic Updates**: Experience how to update UI before API confirmation
5. **Persistence**: Learn how to integrate localStorage with Redux state
6. **Middleware**: Understand how Redux middleware works with async operations

## Customization

- Modify the `delay` function in `todosSlice.js` to change API simulation timing
- Adjust error simulation probability by changing the random number thresholds
- Add more UI features using the existing `uiSlice`
- Extend the todo model with additional fields like priority, due dates, etc.

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes and demonstrates Redux Toolkit best practices.
