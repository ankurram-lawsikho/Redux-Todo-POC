import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Free external APIs we can use
const EXTERNAL_APIS = {
  // JSONPlaceholder - Free fake API for testing
  posts: 'https://jsonplaceholder.typicode.com/posts',
  users: 'https://jsonplaceholder.typicode.com/users',
  comments: 'https://jsonplaceholder.typicode.com/comments',
  
  // Cat Facts API - Free API for random cat facts
  catFacts: 'https://catfact.ninja/fact',
  
  // Dog API - Free API for random dog images
  dogImages: 'https://dog.ceo/api/breeds/image/random',
  
  // Quotes API - Free API for inspirational quotes
  quotes: 'https://api.quotable.io/random',
  
  // Weather API (requires free API key, but we'll simulate it)
  weather: 'https://api.openweathermap.org/data/2.5/weather',
};

// Async thunk to fetch posts from JSONPlaceholder
export const fetchPosts = createAsyncThunk(
  'externalData/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      console.log('🔄 Fetching posts from external API...');
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const response = await fetch(EXTERNAL_APIS.posts, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Successfully fetched posts:', data.length);
      
      return {
        type: 'posts',
        data: data.slice(0, 10), // Limit to 10 posts for demo
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('❌ Error fetching posts:', error);
      
      // Fallback to mock data if API fails
      const fallbackPosts = [
        {
          id: 1,
          title: "Understanding Redux Toolkit",
          body: "Redux Toolkit is the official, opinionated, batteries-included toolset for efficient Redux development.",
          userId: 1
        },
        {
          id: 2,
          title: "Async Thunks in Action",
          body: "Async thunks provide a powerful way to handle asynchronous operations in Redux applications.",
          userId: 1
        },
        {
          id: 3,
          title: "State Management Best Practices",
          body: "Proper state management is crucial for building scalable and maintainable applications.",
          userId: 2
        }
      ];
      
      console.log('📝 Using fallback posts data');
      
      return {
        type: 'posts',
        data: fallbackPosts,
        timestamp: new Date().toISOString(),
      };
    }
  }
);

// Async thunk to fetch users from JSONPlaceholder
export const fetchUsers = createAsyncThunk(
  'externalData/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      console.log('🔄 Fetching users from external API...');
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const response = await fetch(EXTERNAL_APIS.users, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Successfully fetched users:', data.length);
      
      return {
        type: 'users',
        data: data.slice(0, 5), // Limit to 5 users for demo
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('❌ Error fetching users:', error);
      
      // Fallback to mock data if API fails
      const fallbackUsers = [
        {
          id: 1,
          name: "John Doe",
          username: "johndoe",
          email: "john@example.com",
          phone: "555-0123",
          website: "johndoe.com"
        },
        {
          id: 2,
          name: "Jane Smith",
          username: "janesmith",
          email: "jane@example.com",
          phone: "555-0456",
          website: "janesmith.com"
        }
      ];
      
      console.log('📝 Using fallback users data');
      
      return {
        type: 'users',
        data: fallbackUsers,
        timestamp: new Date().toISOString(),
      };
    }
  }
);

// Async thunk to fetch random cat facts
export const fetchCatFact = createAsyncThunk(
  'externalData/fetchCatFact',
  async (_, { rejectWithValue }) => {
    try {
      console.log('🔄 Fetching cat fact from external API...');
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const response = await fetch(EXTERNAL_APIS.catFacts, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Successfully fetched cat fact:', data.fact);
      
      return {
        type: 'catFact',
        data: data,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('❌ Error fetching cat fact:', error);
      
      // Fallback to mock cat facts if API fails
      const fallbackCatFacts = [
        "Cats have been domesticated for over 4,000 years.",
        "A group of cats is called a 'clowder'.",
        "Cats spend 70% of their lives sleeping.",
        "A cat's purr may be a form of self-healing.",
        "Cats have a third eyelid called a nictitating membrane."
      ];
      
      const randomFact = fallbackCatFacts[Math.floor(Math.random() * fallbackCatFacts.length)];
      console.log('📝 Using fallback cat fact:', randomFact);
      
      return {
        type: 'catFact',
        data: {
          fact: randomFact,
          length: randomFact.length
        },
        timestamp: new Date().toISOString(),
      };
    }
  }
);

// Async thunk to fetch random dog image
export const fetchDogImage = createAsyncThunk(
  'externalData/fetchDogImage',
  async (_, { rejectWithValue }) => {
    try {
      console.log('🔄 Fetching dog image from external API...');
      
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const response = await fetch(EXTERNAL_APIS.dogImages, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Successfully fetched dog image:', data.message);
      
      return {
        type: 'dogImage',
        data: data,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('❌ Error fetching dog image:', error);
      
      // Fallback to a placeholder image if API fails
      const fallbackDogImage = {
        message: "https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=🐕+Dog+Image",
        status: "success"
      };
      
      console.log('📝 Using fallback dog image');
      
      return {
        type: 'dogImage',
        data: fallbackDogImage,
        timestamp: new Date().toISOString(),
      };
    }
  }
);

// Async thunk to fetch random quote
export const fetchQuote = createAsyncThunk(
  'externalData/fetchQuote',
  async (_, { rejectWithValue }) => {
    try {
      console.log('🔄 Fetching quote from external API...');
      
      await new Promise(resolve => setTimeout(resolve, 700));
      
      const response = await fetch(EXTERNAL_APIS.quotes, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Successfully fetched quote:', data.content);
      
      return {
        type: 'quote',
        data: data,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('❌ Error fetching quote:', error);
      
      // Fallback to a local quote if API fails
      const fallbackQuotes = [
        {
          content: "The way to get started is to quit talking and begin doing.",
          author: "Walt Disney",
          tags: ["motivation", "action"]
        },
        {
          content: "Don't be afraid to give up the good to go for the great.",
          author: "John D. Rockefeller",
          tags: ["success", "courage"]
        },
        {
          content: "Innovation distinguishes between a leader and a follower.",
          author: "Steve Jobs",
          tags: ["innovation", "leadership"]
        },
        {
          content: "The future belongs to those who believe in the beauty of their dreams.",
          author: "Eleanor Roosevelt",
          tags: ["dreams", "future"]
        },
        {
          content: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
          author: "Winston Churchill",
          tags: ["success", "perseverance"]
        }
      ];
      
      const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
      console.log('📝 Using fallback quote:', randomQuote.content);
      
      return {
        type: 'quote',
        data: randomQuote,
        timestamp: new Date().toISOString(),
      };
    }
  }
);

// Async thunk to fetch multiple data types in parallel
export const fetchAllData = createAsyncThunk(
  'externalData/fetchAllData',
  async (_, { rejectWithValue, dispatch }) => {
    try {
      console.log('🔄 Fetching all data from external APIs...');
      
      // Fetch all data in parallel
      const [postsResult, usersResult, catFactResult, dogImageResult, quoteResult] = await Promise.allSettled([
        dispatch(fetchPosts()).unwrap(),
        dispatch(fetchUsers()).unwrap(),
        dispatch(fetchCatFact()).unwrap(),
        dispatch(fetchDogImage()).unwrap(),
        dispatch(fetchQuote()).unwrap(),
      ]);
      
      const results = {
        posts: postsResult.status === 'fulfilled' ? postsResult.value : null,
        users: usersResult.status === 'fulfilled' ? usersResult.value : null,
        catFact: catFactResult.status === 'fulfilled' ? catFactResult.value : null,
        dogImage: dogImageResult.status === 'fulfilled' ? dogImageResult.value : null,
        quote: quoteResult.status === 'fulfilled' ? quoteResult.value : null,
      };
      
      console.log('✅ Successfully fetched all data');
      
      return {
        type: 'allData',
        data: results,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('❌ Error fetching all data:', error);
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  posts: [],
  users: [],
  catFact: null,
  dogImage: null,
  quote: null,
  loading: {
    posts: false,
    users: false,
    catFact: false,
    dogImage: false,
    quote: false,
    allData: false,
  },
  error: {
    posts: null,
    users: null,
    catFact: null,
    dogImage: null,
    quote: null,
    allData: null,
  },
  lastFetch: null,
};

const externalDataSlice = createSlice({
  name: 'externalData',
  initialState,
  reducers: {
    clearError: (state, action) => {
      if (action.payload) {
        state.error[action.payload] = null;
      } else {
        state.error = {
          posts: null,
          users: null,
          catFact: null,
          dogImage: null,
          quote: null,
          allData: null,
        };
      }
    },
    clearData: (state, action) => {
      if (action.payload) {
        state[action.payload] = action.payload === 'posts' || action.payload === 'users' ? [] : null;
      } else {
        state.posts = [];
        state.users = [];
        state.catFact = null;
        state.dogImage = null;
        state.quote = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading.posts = true;
        state.error.posts = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading.posts = false;
        state.posts = action.payload.data;
        state.lastFetch = action.payload.timestamp;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading.posts = false;
        state.error.posts = action.payload;
      })
      
      // Fetch users
      .addCase(fetchUsers.pending, (state) => {
        state.loading.users = true;
        state.error.users = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading.users = false;
        state.users = action.payload.data;
        state.lastFetch = action.payload.timestamp;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading.users = false;
        state.error.users = action.payload;
      })
      
      // Fetch cat fact
      .addCase(fetchCatFact.pending, (state) => {
        state.loading.catFact = true;
        state.error.catFact = null;
      })
      .addCase(fetchCatFact.fulfilled, (state, action) => {
        state.loading.catFact = false;
        state.catFact = action.payload.data;
        state.lastFetch = action.payload.timestamp;
      })
      .addCase(fetchCatFact.rejected, (state, action) => {
        state.loading.catFact = false;
        state.error.catFact = action.payload;
      })
      
      // Fetch dog image
      .addCase(fetchDogImage.pending, (state) => {
        state.loading.dogImage = true;
        state.error.dogImage = null;
      })
      .addCase(fetchDogImage.fulfilled, (state, action) => {
        state.loading.dogImage = false;
        state.dogImage = action.payload.data;
        state.lastFetch = action.payload.timestamp;
      })
      .addCase(fetchDogImage.rejected, (state, action) => {
        state.loading.dogImage = false;
        state.error.dogImage = action.payload;
      })
      
      // Fetch quote
      .addCase(fetchQuote.pending, (state) => {
        state.loading.quote = true;
        state.error.quote = null;
      })
      .addCase(fetchQuote.fulfilled, (state, action) => {
        state.loading.quote = false;
        state.quote = action.payload.data;
        state.lastFetch = action.payload.timestamp;
      })
      .addCase(fetchQuote.rejected, (state, action) => {
        state.loading.quote = false;
        state.error.quote = action.payload;
      })
      
      // Fetch all data
      .addCase(fetchAllData.pending, (state) => {
        state.loading.allData = true;
        state.error.allData = null;
      })
      .addCase(fetchAllData.fulfilled, (state, action) => {
        state.loading.allData = false;
        const { posts, users, catFact, dogImage, quote } = action.payload.data;
        if (posts) state.posts = posts.data;
        if (users) state.users = users.data;
        if (catFact) state.catFact = catFact.data;
        if (dogImage) state.dogImage = dogImage.data;
        if (quote) state.quote = quote.data;
        state.lastFetch = action.payload.timestamp;
      })
      .addCase(fetchAllData.rejected, (state, action) => {
        state.loading.allData = false;
        state.error.allData = action.payload;
      });
  },
});

export const { clearError, clearData } = externalDataSlice.actions;
export default externalDataSlice.reducer;
