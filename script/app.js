const correctPin = 1234;

const account = {
    accountName: "Dante",
    balance: 1000,

    getBalance: function () {
        alert(`Balance: ${this.balance}`);
    },

    deposit: function (amount) {
        if (isNaN(amount) || amount <= 0) {
            alert("Invalid amount");
            return;
        }
        this.balance += amount;
    },

    withdraw: function (amount) {
        if (isNaN(amount) || amount <= 0 || amount > this.balance) {
            alert("Invalid withdrawal");
            return;
        }
        this.balance -= amount;
    },

    getAccountName: function () {
        alert(this.accountName);
    }
};

function login() {
    const pin = Number(document.getElementById("pin").value);

    if (pin === correctPin) {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";
    } else {
        alert("Wrong PIN");
    }
}

function deposit() {
    const amount = Number(prompt("Deposit amount"));
    account.deposit(amount);
}

function withdraw() {
    const amount = Number(prompt("Withdraw amount"));
    account.withdraw(amount);
}