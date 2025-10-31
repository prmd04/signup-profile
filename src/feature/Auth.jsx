import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  profile : {
    fullname:'',
    email:'',
    password:''
  },
  token:'',

}

const Auth = createSlice({
  name:"aunthentication",
  initialState,
  reducers:{
    setInformation:(state,action)=>{
      const {fullname,email,password,token} = action.payload;
      state.profile = {fullname,email,password};
      state.token=token;
    },
    removeInformation:(state)=>{
      state.profile = {fullname:'',email:'',password:''};
      state.token='';
    }
  }
})

export const {setInformation,removeInformation} = Auth.actions;
export default Auth.reducer;