let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

document.getElementById("date").valueAsDate = new Date();

function addExpense() {
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  if (!amount || !date) return alert("Fill required fields");

  expenses.push({
    amount: Number(amount),
    category,
    date
  });

  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses(expenses);
  updateChart();
  calculateMonthlySpend();
}

function displayExpenses(data) {
  const list = document.getElementById("list");
  list.innerHTML = "";
  let total = 0;

  data.forEach((e, i) => {
    total += e.amount;
    list.innerHTML += `
      <div class="expense">
        <span>${e.category} – ₹${e.amount}</span>
        <span onclick="deleteExpense(${i})">❌</span>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses(expenses);
  updateChart();
  calculateMonthlySpend();
}

function filterExpenses() {
  const filter = document.getElementById("filter").value;
  if (filter === "All") displayExpenses(expenses);
  else displayExpenses(expenses.filter(e => e.category === filter));
}

function calculateMonthlySpend() {
  const month = document.getElementById("monthPicker").value;
  let total = 0;

  expenses.forEach(e => {
    const d = new Date(e.date);
    if (d.getMonth() == month) total += e.amount;
  });

  document.getElementById("monthlyTotal").innerText = total;
}

function updateChart() {
  const totals = {};
  expenses.forEach(e => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("expenseChart"), {
    type: "pie",
    data: {
      labels: Object.keys(totals),
      datasets: [{
        data: Object.values(totals),
        backgroundColor: [
          "#ff6f91",
          "#6fc2b0",
          "#a78bfa",
          "#fbbf24",
          "#22d3ee",
          "#f97316"
        ]
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            color: "#f5f5f7",
            font: { weight: "bold" }
          }
        }
      }
    }
  });
}

displayExpenses(expenses);
updateChart();
