import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { requestBase } from '../utils/constants';


export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  const response = await fetch(requestBase + '/home.json');
  const data = await response.json();
  return Array.isArray(data) ? data : data.listOfitems;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    loading: true,
  },
  reducers: {
    addPost: (state, action) => {
      state.posts = [action.payload, ...state.posts];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPosts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchPosts.fulfilled, (state, action) => {
      state.posts = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchPosts.rejected, (state) => {
      state.loading = false;
    });
  },
});

export const { addPost } = postsSlice.actions;
export default postsSlice.reducer;
