import { createSlice } from "@reduxjs/toolkit";

const forgotPasswordSlice = createSlice({
    name:"forgotPassword",
    initialState:{
        email:"",
        otp:""
    },
    reducers :{
        setEmailReducer:(state,action)=>{
            state.email=action.payload
        },
        setOtopReducer:(state,action)=>{
            
            state.otp = action.payload
        }
    },
})

export const {setEmailReducer,setOtopReducer} = forgotPasswordSlice.actions
export default forgotPasswordSlice.reducer