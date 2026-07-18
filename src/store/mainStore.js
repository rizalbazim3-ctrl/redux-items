import {configureStore } from "@reduxjs/toolkit"
import counterReducer from "../features/counter/counterSlice"
import counterReducer2 from "../features/counter/counterSlice2"
import todo from "../features/note/todoSlice"

export const mainStore = configureStore({
    reducer :{ 
        counter : counterReducer,
        counter2 : counterReducer2

    }
})