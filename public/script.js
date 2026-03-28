const BASE_URL = "http://127.0.0.1:3000";

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      document.getElementById("error").innerText = data.error;
      return;
    }

    localStorage.setItem("token", data.token);
    window.location.href = "/dashboard.html";

  } catch (err) {
    console.error(err);
  }
}

// LOAD DASHBOARD
async function loadDashboard() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/login.html";
    return;
  }

  // get user
  const userRes = await fetch(`${BASE_URL}/api/protected`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const user = await userRes.json();

  document.getElementById("user").innerText =
    `User ID: ${user.id}, Role: ${user.role}`;

  // get favourites
  const favRes = await fetch(`${BASE_URL}/api/favourites`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const favourites = await favRes.json();

  const list = document.getElementById("favourites");
  list.innerHTML = "";

  favourites.forEach(fav => {
    const li = document.createElement("li");
    li.innerText = fav.property_name;

    const btn = document.createElement("button");
    btn.innerText = "Delete";
    btn.onclick = () => deleteFavourite(fav.id);

    li.appendChild(btn);
    list.appendChild(li);
  });
}

// ADD FAVOURITE
async function addFavourite() {
  const token = localStorage.getItem("token");
  const property = document.getElementById("property").value;

  await fetch(`${BASE_URL}/api/favourites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ property_name: property })
  });

  loadDashboard();
}

// DELETE FAVOURITE
async function deleteFavourite(id) {
  const token = localStorage.getItem("token");

  await fetch(`${BASE_URL}/api/favourites/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  loadDashboard();
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login.html";
}

// Auto load dashboard
if (window.location.pathname.includes("dashboard")) {
  loadDashboard();
}