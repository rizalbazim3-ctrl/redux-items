import { createSlice } from "@reduxjs/toolkit";
import { increment, reset } from "./counterSlice";

const counterSlice2 = createSlice({
    name : "basim",
    initialState : {
        count2 : 0
    },
    reducers : {
        increment2 : (state2)=> {
            state2.count2 += 5},
        decrement2 : (state2)=> {
            state2.count2 -= 5},
        reset2 : (state2)=> {
            state2.count2 = 0}
    }
})
export const {increment2,decrement2,reset2} = counterSlice2.actions

export default counterSlice2.reducer