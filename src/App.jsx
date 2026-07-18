import React from 'react'
import {useSelector,useDispatch} from "react-redux"
import {increment,decrement,reset} from "./features/counter/counterSlice" 
import {increment2,decrement2,reset2} from "./features/counter/counterSlice2"

function App() {

  const count = useSelector((state)=> state.counter.count);
  const count2 = useSelector((state2)=> state2.counter2.count2)
  const dispatch = useDispatch()

  return (
    <>
    <div>
      <button onClick={ ()=> {
        dispatch(decrement())
      }} >➖</button>
      <span>{count}</span>
      <button onClick = {()=> {
        dispatch(increment())
      }}>➕</button>
      <button onClick={()=> {
        dispatch(reset())
      }} >reset</button>
    </div>
    <div>
      <br />
      <br />
      <div>
      <button onClick={ ()=> {
        dispatch(decrement2())
      }} >➖</button>
      <span>{count2}</span>
      <button onClick = {()=> {
        dispatch(increment2())
      }}>➕</button>
      <button onClick={()=> {
        dispatch(reset2())
      }} >reset</button>
    </div>
    </div>
    </>
  )
}

export default App