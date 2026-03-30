// ====================== DOM ELEMENTS ======================
const form = document.getElementById("postForm");
const expense = document.getElementById("expense");
const description = document.getElementById("description");
const options = document.getElementById("options");
const submitBtn = document.getElementById("add");
const premiumBtn = document.getElementById("premium");
const leaderboardBtn = document.getElementById("leaderboardBtn");
const ai = document.getElementById("ai");
const geminiAiForm = document.getElementById("gemini-form");
const downloadBtn = document.getElementById("downloadBtn");

// Getting token & id from localStorage
const token = localStorage.getItem("token");
const id = localStorage.getItem("id");

const API = "http://localhost:3000/expense";

// ====================== INSTANT UI (no flicker) ======================
// Pichli baar ka premium status localStorage mein saved hai
// Toh page load hote hi turant correct buttons dikhao
function applyPremiumUI(isPremium) {
  if (isPremium) {
    premiumBtn.style.display = "none";
    leaderboardBtn.style.display = "inline-flex";
    downloadBtn.style.display = "inline-flex";
    if (ai) ai.style.display = "inline-flex";
    if (geminiAiForm) geminiAiForm.style.display = "block";
    const leaderboardMob = document.getElementById("leaderboardMob");
    const downloadMob = document.getElementById("downloadMob");
    const premiumMob = document.getElementById("premiumMob");
    if (leaderboardMob) leaderboardMob.style.display = "block";
    if (downloadMob) downloadMob.style.display = "block";
    if (premiumMob) premiumMob.style.display = "none";
  } else {
    premiumBtn.style.display = "inline-flex";
    const premiumMob = document.getElementById("premiumMob");
    if (premiumMob) premiumMob.style.display = "block";
  }
  // Sab set hone ke baad visible karo — no flicker
  document.getElementById("topRight").style.visibility = "visible";

  // Page loader hide karo
  const loader = document.getElementById("pageLoader");
  if (loader) {
    loader.classList.add("hide");
    setTimeout(() => loader.remove(), 300);
  }
}

// Saved status se turant apply karo — zero delay
const savedPremium = localStorage.getItem("isPremium") === "true";
applyPremiumUI(savedPremium);

// ====================== PREMIUM STATUS CHECK ======================
(async () => {
  try {
    if (!token) {
      window.location.href = "loginpage.html";
      return;
    }

    const res = await axios.get(
      "http://localhost:3000/premium/updateStatus",
      { headers: { authorization: token } }
    );

    console.log("Premium Status:", res.data);
    const isPremium = res.data.isPremiumUser;

    // localStorage mein save karo future visits ke liye
    localStorage.setItem("isPremium", isPremium);

    // UI update karo
    applyPremiumUI(isPremium);

  } catch (err) {
    console.log("Premium check error", err);
    // Error pe bhi loader hide karo
    const loader = document.getElementById("pageLoader");
    if (loader) {
      loader.classList.add("hide");
      setTimeout(() => loader.remove(), 300);
    }
    // Logout redirect agar token invalid
    window.location.href = "loginpage.html";
  }
})();

// ====================== LOGOUT ======================
const logoutBtn = document.getElementById("logout");

logoutBtn.addEventListener("click", () => {
  const result = confirm("Are you sure you want to logout?");
  if (!result) return;
  localStorage.clear();
  window.location.href = "/expense2/loginpage.html";
});

// ====================== PREMIUM BUTTON ======================
premiumBtn.addEventListener("click", () => {
  window.location.href = `/Cashfree_update_on_5.0.8/views/index.html`;
});

// ====================== LEADERBOARD ======================
leaderboardBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  window.location.href = "/expense2/showleaderboard.html";
});

// ====================== DOWNLOAD FUNCTION ======================
function download() {
  axios
    .get(`http://localhost:3000/expense/download`, {
      headers: { authorization: token }
    })
    .then((response) => {
      if (response.status === 200) {
        const a = document.createElement("a");
        a.href = response.data.downloadUrl;
        a.download = "myexpense.txt";
        a.click();
      }
    })
    .catch((err) => console.log("Download error", err));
}

// ====================== ADD EXPENSE ======================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    expense: expense.value,
    description: options.value,
    category: description.value,
  };

  try {
    await axios.post(API, data, { headers: { authorization: token } });
    form.reset();

    // Show success feedback
    const btn = document.getElementById("add");
    const original = btn.innerText;
    btn.innerText = "✅ Added!";
    btn.style.background = "linear-gradient(135deg, #059669, #10b981)";
    setTimeout(() => {
      btn.innerText = original;
      btn.style.background = "";
    }, 1500);

  } catch (err) {
    console.log("Add expense error", err);
  }
});