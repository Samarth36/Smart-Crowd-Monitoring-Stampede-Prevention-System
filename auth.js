// ✅ Firebase setup
const firebaseConfig = {
  apiKey: "AIzaSyCB7WI0ETUffKpUvJiwiJ72S3f_Xp8nzHY",
  authDomain: "dashboard-7ded7.firebaseapp.com",
  projectId: "dashboard-7ded7",
  storageBucket: "dashboard-7ded7.firebasestorage.app",
  messagingSenderId: "627637549179",
  appId: "1:627637549179:web:f33f42dca873de97fdcade",
  measurementId: "G-6JCP245Q26",
  databaseURL: "https://dashboard-7ded7-default-rtdb.asia-southeast1.firebasedatabase.app/"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
  console.log("✅ Firebase initialized with full config (Auth + Database)");
}

const auth = firebase.auth();
const db = firebase.database ? firebase.database() : null;

if (db) {
  console.log("✅ Firebase Database instance created");
} else {
  console.error("❌ Firebase Database not available - make sure firebase-database.js is loaded");
}

// ✅ Check login status on every page except login page
if (!window.location.href.includes("login.html")) {
  auth.onAuthStateChanged(user => {
    if (!user) {
      console.warn("User not logged in — redirecting to login page...");
      window.location.replace("login.html");
    }
  });
}

// ✅ Logout button (works for all pages)
document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    // Remove any existing event listeners by cloning the button
    const newLogoutBtn = logoutBtn.cloneNode(true);
    logoutBtn.parentNode.replaceChild(newLogoutBtn, logoutBtn);
    
    newLogoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      console.log("Logout button clicked");
      
      if (typeof firebase !== "undefined" && firebase.auth) {
        const authInstance = firebase.auth();
        console.log("Signing out from Firebase...");
        
        authInstance.signOut()
          .then(() => {
            console.log("✅ Logged out successfully");
            // Clear local storage
            localStorage.clear();
            // Redirect to login page after logout
            window.location.replace("login.html");
          })
          .catch(err => {
            console.error("Logout Error:", err);
            // Still redirect even if signOut fails
            localStorage.clear();
            window.location.replace("login.html");
          });
      } else {
        console.warn("Firebase not available, redirecting anyway");
        localStorage.clear();
        window.location.replace("login.html");
      }
    });
  }
});
