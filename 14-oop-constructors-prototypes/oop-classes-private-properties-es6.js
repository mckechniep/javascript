
// a feature called class fields or private fields
// different from the underscore _ convention
// actually prevents private entites from being accessed

class Wallet {
    // don't need constructor function 
    #balance = 0;
    #transactions = [];

    deposit(amount) {
        this.#processDeposit(amount);
        this.#balance += amount;
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            console.log('not enough dosh');
            return;
        } else {
            this.#processWithdraw(amount);
            this.#balance -= amount;
        }
    }


    #processDeposit(amount) {
        console.log(`Depositing ${amount}`);

        this.#transactions.push({
            type: 'deposit',
            amount,
        })
    }

    
    #processWithdraw(amount) {
        console.log(`withdrawing ${amount}`);

        this.#transactions.push({
            type: 'withdraw',
            amount,
        })
    }

   
    getBalance() {
        return this.#balance;
    }


    get balance() {
        return this.#balance;
    }

    get transactions() {
        return this.#transactions;
    }

}


const wallet = new Wallet();

wallet.deposit(500);
wallet.withdraw(100);
console.log(wallet.balance); // 0
// can't call private fields:
// wallet.#processWithdraw(200); // SyntaxError: Private field '#processWithdraw' must be declared in an enclosing class
// console.log(wallet.#balance); // SyntaxError: Private field '#balance' must be declared in an enclosing class
