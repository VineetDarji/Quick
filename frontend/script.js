let lastResponse = null;

async function compareTax() {
  const basic = document.getElementById("basic").value;

  const res = await fetch("http://localhost:3000/api/tax/compare", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      basic,
      isMonthly: true
    }),
  });

  lastResponse = await res.json();
  document.getElementById("result").innerText =
    JSON.stringify(lastResponse, null, 2);
}

function downloadPDF() {
  fetch("http://localhost:3000/api/tax/download/pdf", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lastResponse),
  });
}

function downloadExcel() {
  fetch("http://localhost:3000/api/tax/download/excel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lastResponse),
  });
}
