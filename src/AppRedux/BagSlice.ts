import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bagitem } from "../Typescript/typescript";

interface BagState {
  bagitem: Bagitem[];
}
const initialState: BagState = {
  bagitem: [],
};
export const bagSlice = createSlice({
  name: "bag",
  initialState,
  reducers: {
    AddToBag: (state, action: PayloadAction<Bagitem>) => {
      const exist = state.bagitem.find(item => item.id === action.payload.id);
      if (exist) {
        state.bagitem = state.bagitem.map(item =>item.id === action.payload.id ? { ...item, number: item.number + 1 } : item
        );
      } else {
        state.bagitem.push({ ...action.payload, number: 1 });
      }
    },
    DECREASE: (state, action: PayloadAction<{ id: number }>) => {
      state.bagitem = state.bagitem.map(item =>item.id === action.payload.id && item.number > 1? { ...item, number: item.number - 1 }: item
      );
    },
    INCREASE: (state, action: PayloadAction<{ id: number }>) => {
      state.bagitem = state.bagitem.map(item => item.id === action.payload.id ? { ...item, number: item.number + 1 }: item
      );
    },
    REMOVE: (state, action: PayloadAction<{ id: number }>) => {
      state.bagitem = state.bagitem.filter(item => item.id !== action.payload.id);
    },
  },
});

export const { AddToBag, DECREASE, INCREASE, REMOVE } = bagSlice.actions;
export default bagSlice.reducer;





