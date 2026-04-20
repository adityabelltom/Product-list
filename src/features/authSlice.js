
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const loginUser = createAsyncThunk("auth/login", async (data) => {
  const res = await axios.post("https://dummyjson.com/auth/login", data);
  localStorage.setItem("token", res.data.token);
  return res.data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null },
  extraReducers: (builder) => {
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.user = action.payload;
    });
  },
});

export default authSlice.reducer;
