function createBankAccount(initialBalance = 0) {
    let balance = initialBalance;
    let transactions = [];

    function deposit(amount) {
        if (typeof amount !== "number" || amount <= 0) {
            return "Error: Deposit amount must be positive";
                   }
                   balance += amount;
                   transactions.push({ type: "deposit", amount, balance});
                   return `Deposited ${amount}`;
    }

    function withdraw(amount) {
        if (typeof amount !== "number" || amount<= 0) {
            return "Error: Withdrawal amount must be positive";
        }
        if (amount > balance) {
            return "Error: Insufficinent balance";
        }
        balance -= amount;
        transactions.push({ type: "withdraw", amount, balance });
        return `Withdrawn ${amount}`;
    }

    function getBalance() {
        return balance;
    }

    function getTransactionHistory() {
        return [...trnsactions];
    }

    return {
        deposit,
        withdraw,
        getBalance,
        getTransactionHistory
    };

}

preinitModule.exports = { createBankAccount };