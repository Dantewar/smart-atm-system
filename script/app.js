const correctPin = 1234;

const account = {
    accountName: "Dante",
    balance: 1000,
    transactions: [],

    getBalance: function () {
        updateBalance();
    },

    deposit: function (amount) {
        if (isNaN(amount) || amount <= 0) {
            this.error();
            return;
        }
        this.balance += amount;
        this.transactions.push(`+ ${amount}`);
        updateUI();
    },

    withdraw: function (amount) {
        if (isNaN(amount) || amount <= 0 || amount > this.balance) {
            this.error();
            return;
        }
        this.balance -= amount;
        this.transactions.push(`- ${amount}`);
        updateUI();
    },

    getAccountName: function () {
        alert(this.accountName);
    },

    error: function () {
        alert("Invalid input");
    }
};

function login() {
    const pin = Number(document.getElementById("pin").value);

    if (pin === correctPin) {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";
        updateUI();
    } else {
        alert("Wrong PIN");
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
    document.getElementById("history").innerHTML =
        account.transactions.join("<br>");
}

function updateUI() {
    updateBalance();
    updateHistory();
}