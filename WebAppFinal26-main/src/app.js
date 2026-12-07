// app.js runs in the browser.
//
// The browser can't talk to the database directly. Instead, it uses fetch()
// to send a message to one of our Netlify Functions (in netlify/functions/),
// and the function talks to the database.
//
// "async" and "await" are needed whenever we talk to the server.
// "await" just means: wait for the server to answer before moving on.


// READ: get all the items from the server and show them on the page
async function loadItems() {
  const response = await fetch("/api/get-items");
  const items = await response.json();

  const list = document.getElementById("item-list");
  list.innerHTML = "";

  for (const item of items) {
    list.innerHTML += `
      <li>
        <span>${item.title}</span>
        <button onclick="editItem(${item.id})">Edit</button>
        <button onclick="deleteItem(${item.id})">Delete</button>
      </li>
    `;
  }
}

async function loadCompletions() {
  const response = await fetch("/api/get-completions");
  const completions = await response.json();

  const list = document.getElementById("completion-list");
  list.innerHTML = "";

  for (const completion of completions) {
    list.innerHTML += `
      <li>
        <span>${completion.percentage}%</span>
        <button onclick="editCompletion(${completion.id})">Edit</button>
        <button onclick="deleteCompletion(${completion.id})">Delete</button>
      </li>
    `;
  }
}

async function addItem() {
  const input = document.getElementById("title-input");
  const title = input.value;

  if (title === "") {
    alert("Please type something first!");
    return;
  }
  await fetch("/api/add-item", {
    method: "POST",
    body: JSON.stringify({ title: title }),
  });

  input.value = "";
  loadItems();
}

async function addCompletion() {
  const input = document.getElementById("completion-input");
  const completion = Number(input.value);

  if (input.value === "" || !Number.isInteger(completion) || completion < 1 || completion > 100) {
    alert("Please enter a whole number from 1 to 100.");
    return;
  }

  const res = await fetch("/api/add-completion", {
    method: "POST",
    body: JSON.stringify({ percentage: completion }),
  });

  if (!res.ok) {
    console.error("add-completion failed:", res.status, await res.text());
    return;
  }

  input.value = "";
  loadCompletions();
}

async function editItem(id) {
  const newTitle = prompt("Enter the new title:");

  if (newTitle === null || newTitle === "") {
    return;
  }

  await fetch("/api/update-item", {
    method: "POST",
    body: JSON.stringify({ id: id, title: newTitle }),
  });

  loadItems();
}

async function deleteItem(id) {
  if (!confirm("Are you sure you want to delete this?")) {
    return;
  }

  await fetch("/api/delete-item", {
    method: "POST",
    body: JSON.stringify({ id: id }),
  });

  loadItems();
}

async function deleteCompletion(id) {
  if (!confirm("Are you sure you want to delete this?")) {
    return;
  }

  const res = await fetch("/api/delete-completion", {
    method: "POST",
    body: JSON.stringify({ id: id }),
  });

  if (!res.ok) {
    console.error("delete-completion failed:", res.status, await res.text());
    return;
  }

  loadCompletions();
}

async function editCompletion(id) {
  const input = prompt("Enter the new completion %:");

  if (input === null || input === "") {
    return;
  }

  const percentage = Number(input);
  if (!Number.isInteger(percentage) || percentage < 1 || percentage > 100) {
    alert("Please enter a whole number from 1 to 100.");
    return;
  }

  const res = await fetch("/api/update-completion", {
    method: "POST",
    body: JSON.stringify({ id: id, percentage: percentage }),
  });

  if (!res.ok) {
    console.error("update-completion failed:", res.status, await res.text());
    return;
  }

  loadCompletions();
}

// Show everything as soon as the page opens
loadItems();
loadCompletions();