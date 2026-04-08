const correctPin = 1234;

function login() {
    const pin = Number(document.getElementById("pin").value);

    if (pin === correctPin) {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";
    } else {
        alert("Wrong PIN");
    }
}