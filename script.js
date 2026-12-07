const fmt = (n) =>
  isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
    : "—";

const $ = (id) => document.getElementById(id);

function updateCalculator() {
  const expenses = parseFloat($("monthlyExpenses").value) || 0;
  const monthly = parseFloat($("monthlyInvestment").value) || 0;
  const current = parseFloat($("currentSavings").value) || 0;
  const annualReturn = (parseFloat($("annualReturn").value) || 0) / 100;

  const fiNumber = expenses * 12 * 25;
  $("fiNumber").textContent = fmt(fiNumber);

  // Months to reach FI, compounding monthly; cap search at 100 years.
  const r = annualReturn / 12;
  let balance = current;
  let months = 0;
  if (balance >= fiNumber) {
    months = 0;
  } else if (monthly <= 0 && (r <= 0 || balance <= 0)) {
    months = Infinity;
  } else {
    while (balance < fiNumber && months <= 1200) {
      balance = balance * (1 + r) + monthly;
      months++;
    }
    if (months > 1200) months = Infinity;
  }

  $("fiYears").textContent =
    months === 0
      ? "You've already reached it 🎉"
      : isFinite(months)
        ? `${Math.floor(months / 12)} years, ${months % 12} months`
        : "Not reachable on these inputs — try raising the monthly amount";

  // Comparison: same time period, contributions only, no growth.
  $("noInvest").textContent = isFinite(months)
    ? fmt(current + monthly * months) + " (vs. " + fmt(fiNumber) + " invested)"
    : "—";
}

function updateBudget() {
  const income = parseFloat($("income").value) || 0;
  $("needs").textContent = fmt(income * 0.5);
  $("wants").textContent = fmt(income * 0.3);
  $("savings").textContent = fmt(income * 0.2);
}

function updateChecklist() {
  const boxes = document.querySelectorAll("#checklist input[type=checkbox]");
  const done = [...boxes].filter((b) => b.checked).length;
  $("checklistProgress").textContent =
    done === 0
      ? "Tick items off as you complete them this month."
      : `${done} of ${boxes.length} done this month${done === boxes.length ? " — full house, well done!" : "."}`;
}

["monthlyExpenses", "monthlyInvestment", "currentSavings", "annualReturn"].forEach((id) =>
  $(id).addEventListener("input", updateCalculator)
);
$("income").addEventListener("input", updateBudget);
document.querySelectorAll("#checklist input").forEach((b) => b.addEventListener("change", updateChecklist));

updateCalculator();
updateBudget();
updateChecklist();
