import { useState } from "react";
import { supabase } from "./lib/supabase";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  // 🔐 LOGIN
  async function login() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    setUser(data.user);
  }

  // 🆕 REGISTER
  async function register() {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Conta criada! Faz login agora.");
  }

  // 🚪 LOGOUT
  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  // 👉 SE LOGADO MOSTRA DASHBOARD
  if (user) {
    return (
      <div>
        <button onClick={logout}>Logout</button>
        <Dashboard user={user} />
      </div>
    );
  }

  // 👉 LOGIN SCREEN
  return (
    <div style={{ padding: 20 }}>
      <h1>Login</h1>

      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <button onClick={login}>Login</button>
      <button onClick={register}>Register</button>
    </div>
  );
}