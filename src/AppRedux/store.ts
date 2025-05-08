import { configureStore } from "@reduxjs/toolkit";
import bagReducer from "./BagSlice";
import favoriteReducer from "./FavoriteSlice";

export const store = configureStore({
  reducer: {
    bag: bagReducer,
    Favorite: favoriteReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;

