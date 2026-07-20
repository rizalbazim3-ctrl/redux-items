import React, { useState } from 'react'
import {useSelector,useDispatch} from "react-redux"
import {increment,decrement,reset} from "./features/counter/counterSlice" 
import {increment2,decrement2,reset2} from "./features/counter/counterSlice2"
import { setNote,setEdit,setdelete } from './features/todo/todoSlice'

function App() {
  const [item,setItem] = useState("")
  const [isedit,setIsedit] = useState(null)

  const count = useSelector((state)=> state.counter.count);
  const count2 = useSelector((state2)=> state2.counter2.count2)
  const note = useSelector((state)=> state.todo.note)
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
    <br /><br /><br />

    <input type="text" placeholder='enter note' value={item} 
    onChange={(e)=> setItem(e.target.value)}/>
    { isedit ? <button onClick={()=> { 
      dispatch(setEdit({
       note : item,
       id : isedit,
    }))
    setIsedit(null)
    setItem("")
  }}
    >update</button>  : 
    <button onClick={()=> {
      dispatch(setNote({
        note : item,
        id : crypto.randomUUID()
      }
      )) 
      setItem("")
    }}>save</button>}
    <br />
      {note.map((item,index)=> <p key = {index}> {item.note}
        <br />
        <button onClick={()=> {
          setItem(item.note)
          setIsedit( item.id)
        }}
        >edit</button>
        <button onClick={()=> {
          dispatch(setdelete(item.id))
        }}
        >delete</button>
      </p>)}
    </div>
    </>
  )
}

export default App