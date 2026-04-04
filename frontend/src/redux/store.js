import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice"
import creatorSlice from "./creatorSlice"

export const store=configureStore({
    reducer:{
        user:userSlice,
        creator:creatorSlice,
    }
})