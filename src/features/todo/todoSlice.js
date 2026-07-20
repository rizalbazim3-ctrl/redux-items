import {createSlice} from "@reduxjs/toolkit"

const todoSlice = createSlice({
    name : "todo",
    initialState : {
        note : []
    },
    reducers : {
        setNote(state,action){
         state.note.push({note : action.payload.note ,
            id : action.payload.id
         })
        },
        setdelete(state,action){
            state.note = state.note.filter((item)=> item.id !== action.payload)
        },
        setEdit(state,action){
            const note1 = state.note.find((item)=> item.id === action.payload.id)
            if(note1){
                note1.note = action.payload.note
            }
        }
    }
})

export default todoSlice.reducer
export const {setNote,setdelete,setEdit} = todoSlice.actions