export function aiAdvisor(transactions) {
  const expenses = transactions.filter(t => t.type === "expense");
  const income = transactions.filter(t => t.type === "income");

  const totalExpense = expenses.reduce((a, b) => a + Number(b.amount), 0);
  const totalIncome = income.reduce((a, b) => a + Number(b.amount), 0);

  const food = expenses
    .filter(t => t.category === "food")
    .reduce((a, b) => a + Number(b.amount), 0);

  let message = "";

  if (totalExpense > totalIncome) {
    message = "⚠️ Estás a gastar mais do que ganhas";
  } else if (food > 200) {
    message = "🍔 Gastos altos em comida";
  } else {
    message = "✅ Finanças equilibradas";
  }

  return { message, totalExpense, totalIncome };
}