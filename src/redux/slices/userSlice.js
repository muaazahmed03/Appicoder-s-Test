import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  users: [],
  selectedUser: null,
  loading: false,
  error: null,
}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setUsers: (state, action) => {
      state.users = action.payload
      state.error = null
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload
    },
  },
})

export const { setLoading, setUsers, setError, setSelectedUser } = userSlice.actions
export default userSlice.reducer
