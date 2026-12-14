const form = document.getElementById("form");
const list = document.getElementById("list");
const filter = document.getElementById("filter");

// load saved data (if any)
let expenses = [];
try {
  expenses = JSON.parse(localStorage.getItem("expenses")) || [];
} catch (e) {
  console.log("could not load saved data");
}

function save() {
  try {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  } catch (e) {
    console.log("could not save");
  }
}

function show() {
  list.innerHTML = "";
  let total = 0;
  const items = expenses.filter(x => filter.value === "All" || x.category === filter.value);

  items.forEach(item => {
    total += item.amount;

    const li = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = item.title + " (" + item.category + ")";
    const price = document.createElement("span");
    price.textContent = item.amount.toFixed(2);
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      expenses = expenses.filter(x => x.id !== item.id);
      save();
      show();
    };

    li.append(name, price, del);
    list.appendChild(li);
  });

  // total follows the filter
  document.getElementById("total").textContent = total.toFixed(2);
  document.getElementById("empty").hidden = items.length > 0;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!title || amount <= 0) return;

  const category = document.getElementById("category").value;
  expenses.push({ id: Date.now(), title, amount, category });
  save();
  form.reset();
  filter.value = "All";
  show();
});

filter.addEventListener("change", show);
show();
