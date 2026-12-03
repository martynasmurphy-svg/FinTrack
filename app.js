

let transactions = [
    {
        name: "Part-time job",
        amount: 190,
        type: "income"
    },
    {
        name: "Groceries",
        amount: 32.50,
        type: "expense"
    },
    {
        name: "Sold Headphones",
        amount: 45,
        type: "income"
    }
];
function calculateBalance() {
    let balance = 0;
    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].type === "income") {
            balance += transactions[i].amount;
        } else {
            balance -= transactions[i].amount;
        }
    }
    return balance;
}
console.log(calculateBalance());

const totalbalance = document.getElementById("total-balance");
totalbalance.textContent = "£" + calculateBalance().toFixed(2);


function calculateIncome() {
    let income = 0;
    for (let i =0; i < transactions.length; i++) {
        if ( transactions[i].type === "income"){
            income += transactions[i].amount;
        }
    }
    return income;
}
function calculateExpenses() {
    let expenses = 0;
    for (let i =0; i < transactions.length; i++) {
        if ( transactions[i].type === "expense"){
            expenses += transactions[i].amount;
        }
    }
    return expenses;
}

const totalincome = document.getElementById("total-income");
totalincome.textContent = "£" + calculateIncome().toFixed(2);

const totalexpenses = document.getElementById("total-expenses");
totalexpenses.textContent = "£" + calculateExpenses().toFixed(2);

