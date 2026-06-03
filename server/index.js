import express from "express";
import cors from "cors";
import Stripe from "stripe";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json());

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// =========================
// STRIPE CHECKOUT (PLANS)
// =========================
app.post("/checkout", async (req, res) => {
  const { userId, plan } = req.body;

  const prices = {
    starter: 500,
    pro: 1200,
    premium: 2500,
  };

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "eur",
          product_data: {
            name: `AI Money Hub - ${plan}`,
          },
          unit_amount: prices[plan],
          recurring: { interval: "month" },
        },
        quantity: 1,
      },
    ],
    success_url: process.env.FRONTEND_URL,
    cancel_url: process.env.FRONTEND_URL,
    metadata: { userId, plan },
  });

  res.json({ url: session.url });
});

// =========================
// AI (GPT REAL)
// =========================
app.post("/ai", async (req, res) => {
  const { transactions } = req.body;

  try {
    const total = transactions.reduce(
      (a, b) => a + Number(b.amount),
      0
    );

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "És um assistente financeiro inteligente.",
        },
        {
          role: "user",
          content: `
Analisa estas despesas:
Total: €${total}
Dados: ${JSON.stringify(transactions)}

Dá conselho simples para poupar dinheiro.
          `,
        },
      ],
    });

    res.json({
      message: response.choices[0].message.content,
    });
  } catch (err) {
    res.status(500).json({ error: "AI error" });
  }
});

// =========================
// START
// =========================
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log("Server running on", PORT);
});