import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const API_URL = "https://YOUR-BACKEND.onrender.com";

export default function Dashboard({ user }) {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [aiMessage, setAiMessage] = useState("");
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    if (user) {
      load();
    }
  }, [user]);

  async function load() {
    const { data } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id);

    setTransactions(data || []);
  }

  async function add() {
    if (!amount) return;

    await supabase.from("transactions").insert({
      user_id: user.id,
      amount: Number(amount),
      type: "expense",
      category: "food",
    });

    setAmount("");
    load();
  }

  async function goPro(plan) {
    const res = await fetch(`${API_URL}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, plan }),
    });

    const data = await res.json();
    window.location.href = data.url;
  }

  async function askAI() {
    if (!isPro) {
      setAiMessage("🔒 PRO necessário para AI");
      return;
    }

    const res = await fetch(`${API_URL}/ai`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactions }),
    });

    const data = await res.json();
    setAiMessage(data.message);
  }

  const total = transactions.reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>

      <h1>💰 AI Money Hub</h1>
      <p>{user.email}</p>

      {/* PLANS */}
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => goPro("starter")}>Starter €5</button>
        <button onClick={() => goPro("pro")}>Pro €12</button>
        <button onClick={() => goPro("premium")}>Premium €25</button>
      </div>

      {/* BALANCE */}
      <h2>Balance €{total}</h2>

      {/* ADD */}
      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="amount"
      />
      <button onClick={add}>Add</button>

      {/* AI */}
      <button onClick={askAI}>Ask AI</button>
      <p>{aiMessage}</p>

      {/* CHART */}
      <div style={{ height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={transactions}>
            <XAxis dataKey="created_at" hide />
            <YAxis />
            <Tooltip />
            <Line dataKey="amount" stroke="#000" />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}