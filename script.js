let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Add Expense
function addExpense() {
  let title = document.getElementById("title").value;
  let amount = parseFloat(document.getElementById("amount").value);
  let category = document.getElementById("category").value;

  if (title && amount) {
    expenses.push({ title, amount, category });
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses(expenses);
    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
  }
}

// Display Expenses
function displayExpenses(items) {
  let html = "";
  let total = 0;
  items.forEach((e, i) => {
    total += e.amount;
    html += `<div class="expense">
      <div><strong>${e.title}</strong> - ₹${e.amount} <br><small>${e.category}</small></div>
      <button onclick="deleteExpense(${i})">❌</button>
    </div>`;
  });
  document.getElementById("expenseList").innerHTML = html;
  document.getElementById("total").innerText = total;
}

// Delete Expense
function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses(expenses);
}

// Filter & Sort
function applyFilterSort() {
  let filter = document.getElementById("filter").value;
  let sort = document.getElementById("sort").value;
  let filtered = [...expenses];

  // Filter
  if (filter !== "All") {
    filtered = filtered.filter(e => e.category === filter);
  }

  // Sort
  if (sort === "amountHigh") {
    filtered.sort((a, b) => b.amount - a.amount);
  } else if (sort === "amountLow") {
    filtered.sort((a, b) => a.amount - b.amount);
  }

  displayExpenses(filtered);
}

// Initial display
displayExpenses(expenses);