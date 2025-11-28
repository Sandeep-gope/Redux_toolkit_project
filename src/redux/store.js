import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'

export const store = configureStore({
    reducer: {
      counter: counterReducer,
    },
  })

  // Steps:
  //1. Create store.js
  //2. Wrap App component under Provider
  //3. Create Slice.jsx
  //4. Register reducer in store.js