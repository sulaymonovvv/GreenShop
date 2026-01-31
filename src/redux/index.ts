import { configureStore } from "@reduxjs/toolkit";
import modalSlice from "./modal-store";
import userSlice from "./user-slice";

// store yaratish
export const store = configureStore({
  reducer: {
    modalSlice,
    userSlice,
    // bu yerga slice'larni qo'shasiz, masalan:
    // counter: counterReducer,
  },
});

// Root state tipi
export type RootStore = ReturnType<typeof store.getState>;

// Dispatch tipi
export type DispatchType = typeof store.dispatch;
