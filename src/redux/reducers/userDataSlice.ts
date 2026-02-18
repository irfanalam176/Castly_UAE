import { createSlice } from "@reduxjs/toolkit";


const userDataSlice = createSlice({
    name:"userData",
    initialState:{},
    reducers :{
        setUserProfileData:(state,action)=>{
            return action.payload
        }
    },
})
export const {setUserProfileData} = userDataSlice.actions
export default userDataSlice.reducer