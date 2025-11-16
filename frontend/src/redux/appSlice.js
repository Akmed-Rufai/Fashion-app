// src/redux/appSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dataOne: [],
  dataTwo: [],
  dataThree: [],
  dataFour: [],
  dataFive: [],
};

const appSlice = createSlice({
  name: "FashionApp",
  initialState,
  reducers: {
    setContext: (state, action) => {
      state.dataOne = action.payload;
    },
    createContext: (state, action) => {
      state.dataOne.unshift(action.payload);
    },
    deleteContext: (state, action) => {
      state.dataOne = state.dataOne.filter((d) => d._id !== action.payload);
    },
    editContext: (state, action) => {
      state.dataOne = [action.payload];
    },

    // dataTwo
    setContext2: (state, action) => {
      state.dataTwo = action.payload;
    },
    createContext2: (state, action) => {
      state.dataTwo.unshift(action.payload);
    },
    deleteContext2: (state, action) => {
      state.dataTwo = state.dataTwo.filter((d) => d._id !== action.payload);
    },
    editContext2: (state, action) => {
      state.dataTwo = [action.payload];
    },

// dataThree
    setContext3: (state, action) => {
      state.dataThree = action.payload;
    },
    createContext3: (state, action) => {
      state.dataThree.unshift(action.payload);
    },
    deleteContext3: (state, action) => {
      state.dataThree = state.dataThree.filter(d => d._id !== action.payload);
    },
    editContext3: (state, action) => {
      state.dataThree = [action.payload];
    },


    // dataFour
    setContext4: (state, action) => {
      state.dataFour = action.payload;
    },
    createContext4: (state, action) => {
      state.dataFour.unshift(action.payload);
    },

    // dataFive
    setContext5: (state, action) => {
      state.dataFive = action.payload;
    },
    createContext5: (state, action) => {
      state.dataFive.unshift(action.payload);
    },

    // Upload update
    uploadContext: (state, action) => {
      state.dataOne = state.dataOne.map((d) =>
        d._id === action.payload._id ? action.payload : d
      );
    },
  },
});

export const {
  setContext,
  createContext,
  deleteContext,
  editContext,
  setContext2,
  createContext2,
  deleteContext2,
  editContext2,
  setContext3,
  createContext3,
  deleteContext3,
  editContext3,
  setContext4,
  createContext4,
  setContext5,
  createContext5,
  uploadContext,
} = appSlice.actions;

export default appSlice.reducer;
