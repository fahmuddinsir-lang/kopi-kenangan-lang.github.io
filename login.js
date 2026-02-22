// CEK LOGIN
if (localStorage.getItem("login") !== "true") {
  window.location.href = "login.html";
}
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if(user === "admin" && pass === "1234"){
    localStorage.setItem("login", "true"); // SIMPAN STATUS LOGIN
    window.location.href = "index.html";
  } else {
    alert("Username atau password salah");
  }
});
