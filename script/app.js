const correctPin = 1234;
const maxAttempts = 3;

let pinTries = 0;

const account = {
    accountName: "Dante",
    balance: Number(localStorage.getItem("balance")) || 1000,
    transactions: JSON.parse(localStorage.getItem("transactions")) || [],

    getBalance: function () { updateBalance(); },

    deposit: function(amount) {
        if (isNaN(amount) || amount <= 0) { this.error(); return; }
        this.balance += amount;
        this.transactions.push({type: "Deposit", amount, date: new Date().toLocaleString()});
        this.save();
        updateUI();
    },

    withdraw: function(amount) {
        if (isNaN(amount) || amount <= 0 || amount > this.balance) { this.error(); return; }
        this.balance -= amount;
        this.transactions.push({type: "Withdraw", amount, date: new Date().toLocaleString()});
        this.save();
        updateUI();
    },

    getAccountName: function() { alert(this.accountName); },

    error: function() { alert("Invalid input"); },

    save: function() {
        localStorage.setItem("balance", this.balance);
        localStorage.setItem("transactions", JSON.stringify(this.transactions));
    }
};

function login() {
    const pin = Number(document.getElementById("pin").value);
    pinTries++;
    if (pin === correctPin) {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";
        updateUI();
    } else {
        if (pinTries >= maxAttempts) {
            alert("Max PIN attempts reached");
            document.getElementById("pin").disabled = true;
        } else {
            alert("Wrong PIN");
        }
        document.getElementById("pinAttempts").innerText = `Attempts: ${pinTries}/${maxAttempts}`;
    }
}

function deposit() {
    const amount = Number(document.getElementById("amount").value);
    account.deposit(amount);
}

function withdraw() {
    const amount = Number(document.getElementById("amount").value);
    account.withdraw(amount);
}

function logout() {
    document.getElementById("app").style.display = "none";
    document.getElementById("login").style.display = "block";
}

function updateBalance() {
    document.getElementById("balance").innerText = account.balance;
}

function updateHistory() {
    const historyEl = document.getElementById("history");
    historyEl.innerHTML = account.transactions.map(tx => `${tx.date} - ${tx.type}: ${tx.amount}`).join("<br>");
}

function updateUI() {
    updateBalance();
    updateHistory();
}