import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../Typescript/typescript";

interface FavoriteState {
  FavoritItem: Product[];
}

const initialState: FavoriteState = {
  FavoritItem: [],
};
export const FavoriteSlice = createSlice({
  name: "Favorite",
  initialState,
  reducers: {
    likeditem: (state, action: PayloadAction<Product>) => {
      const favo = state.FavoritItem.find(item => item.id === action.payload.id);
      if (favo) {
        state.FavoritItem = state.FavoritItem.filter(item => item.id !== action.payload.id);
      } else {
        state.FavoritItem = [...state.FavoritItem, action.payload];
      }
    },
  },
});

export const { likeditem } = FavoriteSlice.actions;
export default FavoriteSlice.reducer;
