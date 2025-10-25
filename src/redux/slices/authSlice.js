import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  isAuthenticated: false,
  user: null,
  email: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true
      state.email = action.payload.email
      state.user = action.payload
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.email = null
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
