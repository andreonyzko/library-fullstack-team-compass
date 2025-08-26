import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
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
}

// --- Estado inicial ---
const initialState: AuthState = {
  isAuthenticated: false, // não assume autenticado
  userId: null,
  role: null,
  token: Cookies.get("token") || null, // mantém cookie, mas não considera válido ainda
  user: null,
  status: "idle",
  error: null,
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

    //Retornar dados do usuário junto com token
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
      Cookies.remove("token");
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
        state.isAuthenticated = true; // só marca como autenticado aqui
        state.user = action.payload;
        state.userId = action.payload.id;
        state.role = action.payload.role;
        state.token = action.payload.token;

        // Atualiza cookie com token válido
        Cookies.set("token", action.payload.token, {
          expires: 1,
          sameSite: "strict",
          secure: true,
        });
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Erro desconhecido";
        state.isAuthenticated = false; // garante que não marca como autenticado
        state.token = null;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
