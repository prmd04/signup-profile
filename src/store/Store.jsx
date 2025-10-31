import {configureStore} from '@reduxjs/toolkit'
import authReducer from '../feature/Auth'

const Store = configureStore({
  reducer:{
    auth:authReducer,
  }
})

export default Store;