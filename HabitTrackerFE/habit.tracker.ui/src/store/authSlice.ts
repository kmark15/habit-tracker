import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  token: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // These are reducer functions, functions which updates the redux state with the help of payload.
    setCredentials: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

// These are action creator functions, functions which basically returns the action and we are dispatching this actions, and then redux performs logic depending on it.
export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
