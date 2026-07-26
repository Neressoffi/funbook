import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { requestBase } from '../utils/constants';


export const fetchProfile = createAsyncThunk('user/fetchProfile', async () => {
  const response = await fetch(requestBase + '/john_doe.json');
  return await response.json();
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    userLoggedIn: false,
    userName: null,
    profile: null,
    loading: true,
  },
  reducers: {
    login: (state, action) => {
      state.userLoggedIn = true;
      state.userName = action.payload;
    },
    logout: (state) => {
      state.userLoggedIn = false;
      state.userName = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProfile.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProfile.fulfilled, (state, action) => {
      state.profile = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchProfile.rejected, (state) => {
      state.loading = false;
    });
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
