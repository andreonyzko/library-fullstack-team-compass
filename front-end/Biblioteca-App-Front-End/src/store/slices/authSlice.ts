import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import api from "../../services/axios";

// --- Tipos ---
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  role: string | null;
  token: string | null;
  user: User | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  rehydrated: boolean; // << adicionamos aqui
}

// --- Estado inicial ---
const initialState: AuthState = {
  isAuthenticated: false,
  userId: null,
  role: null,
  token: Cookies.get("token") || null,
  user: null,
  status: "idle",
  error: null,
  rehydrated: false, // começa false
};

// --- Thunk de login ---
export const loginUser = createAsyncThunk<
  User & { token: string },
  { email: string; password: string },
  { rejectValue: string }
>("auth/loginUser", async ({ email, password }, { rejectWithValue }) => {
  try {
    //Login para pegar token
    const loginRes = await api.post<{ token: string }>("/api/auth/login", {
      email,
      password,
    });
    const token = loginRes.data.token;

    //Buscar dados do usuário usando token
    const userRes = await api.get<User>("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });

    return { ...userRes.data, token };
  } catch {
    return rejectWithValue(
      "Credenciais inválidas. Verifique seu e-mail e senha."
    );
  }
});

// --- Slice ---
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.userId = null;
      state.role = null;
      state.token = null;
      state.user = null;
      state.rehydrated = true; // evita ficar travado
      Cookies.remove("token");
    },
    setRehydrated: (state, action: PayloadAction<boolean>) => {
      state.rehydrated = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.isAuthenticated = true;
        state.user = action.payload;
        state.userId = action.payload.id;
        state.role = action.payload.role;
        state.token = action.payload.token;

        Cookies.set("token", action.payload.token, {
          expires: 1,
          sameSite: "strict",
          secure: true,
        });
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Erro desconhecido";
        state.isAuthenticated = false;
        state.token = null;
        Cookies.remove("token");
      });
  },
});

export const { logout, setRehydrated } = authSlice.actions;
export default authSlice.reducer;
