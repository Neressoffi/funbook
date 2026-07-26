import { configureStore } from '@reduxjs/toolkit';
import likedImagesReducer from './likedImagesSlice';
import userReducer from './userSlice';
import postsReducer from './postsSlice';

export const store = configureStore({
  reducer: {
    likedImages: likedImagesReducer,
    user: userReducer,
    posts: postsReducer,
  },
});
