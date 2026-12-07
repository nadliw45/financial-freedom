const fmt = (n) =>
  isFinite(n)
    ? n.toLocaleString("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })
    : "—";

const $ = (id) => document.getElementById(id);

function updateCalculator() {
  const expenses = parseFloat($("monthlyExpenses").value) || 0;
  const monthly = parseFloat($("monthlyInvestment").value) || 0;
  const current = parseFloat($("currentSavings").value) || 0;
  const annualReturn = (parseFloat($("annualReturn").value) || 0) / 100;

  const fiNumber = expenses * 12 * 25;
  $("fiNumber").textContent = fmt(fiNumber);

  // Bulan yang dibutuhkan untuk mencapai target, dihitung majemuk bulanan; pencarian dibatasi 100 tahun.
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
      ? "Kamu sudah mencapainya 🎉"
      : isFinite(months)
        ? `${Math.floor(months / 12)} tahun, ${months % 12} bulan`
        : "Tidak tercapai dengan angka ini — coba naikkan jumlah bulanannya";

  // Perbandingan: periode yang sama, hanya setoran, tanpa pertumbuhan.
  $("noInvest").textContent = isFinite(months)
    ? fmt(current + monthly * months) + " (vs. " + fmt(fiNumber) + " jika diinvestasikan)"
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
      ? "Centang itemnya satu per satu saat kamu menyelesaikannya bulan ini."
      : `${done} dari ${boxes.length} selesai bulan ini${done === boxes.length ? " — lengkap semua, kerja bagus!" : "."}`;
}

["monthlyExpenses", "monthlyInvestment", "currentSavings", "annualReturn"].forEach((id) =>
  $(id).addEventListener("input", updateCalculator)
);
$("income").addEventListener("input", updateBudget);
document.querySelectorAll("#checklist input").forEach((b) => b.addEventListener("change", updateChecklist));

// Menu hamburger untuk layar kecil (smartphone & tablet)
const navToggle = $("navToggle");
const navLinks = $("navLinks");
function closeNav() {
  navLinks.classList.remove("open");
  navToggle.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));
document.addEventListener("click", (e) => {
  if (navLinks.classList.contains("open") && !e.target.closest(".nav")) closeNav();
});

updateCalculator();
updateBudget();
updateChecklist();
