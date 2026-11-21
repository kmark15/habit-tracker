import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  token: sessionStorage.getItem("token"),
  isAuthenticated: !!sessionStorage.getItem("token"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // These are reducer functions, functions which updates the redux state with the help of payload.
    setCredentials: (state, action) => {
      const token = action.payload.token || action.payload;
      state.token = token;
      state.isAuthenticated = true;
      sessionStorage.setItem("token", token);
    },

    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      sessionStorage.removeItem("token");
    },
  },
});

// These are action creator functions, functions which basically returns the action and we are dispatching this actions, and then redux performs logic depending on it.
export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
