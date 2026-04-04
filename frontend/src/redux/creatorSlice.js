import {createSlice} from "@reduxjs/toolkit"


const creatorSlice=createSlice({
    name:"creator",
    initialState:{
        myCreatorData:null
    },
    reducers:{
        setMyCreatorData:(state,action)=>{
            state.myCreatorData=action.payload
        }
    }
})

export const {setMyCreatorData}=creatorSlice.actions
export default creatorSlice.reducer