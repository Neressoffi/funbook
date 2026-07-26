import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { requestBase } from '../utils/constants';


export const fetchLikedImages = createAsyncThunk('likedImages/init', async () => {
  const response = await fetch(requestBase + '/john_doe.json');
  const profile = await response.json();
 
  return profile.likedImages.map((image) => ({ itemId: image.id, url: image.url }));
});

const likedImagesSlice = createSlice({
  name: 'likedImages',
  initialState: {
    likedImages: [],
    loading: true,
  },
  reducers: {
    likeImage: (state, action) => {
      state.likedImages = [...state.likedImages, action.payload];
    },
    unLikeImage: (state, action) => {
      state.likedImages = state.likedImages.filter(
        (image) => image.itemId !== action.payload.itemId
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchLikedImages.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchLikedImages.fulfilled, (state, action) => {
      state.likedImages = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchLikedImages.rejected, (state) => {
      state.loading = false;
    });
  },
});

export const { likeImage, unLikeImage } = likedImagesSlice.actions;
export default likedImagesSlice.reducer;
