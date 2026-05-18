let login = prompt("Enter your login");
login !== "admin" && alert("Access denied");
login === "admin" && prompt("Enter your password") === "12345" && alert("Welcome") || alert("Wrong password");