// OOP & Encapsulation
// we can hide data or specific propertie and methods of a class

// Standard Class with no Encapsulation, no private properties or methods:
// class Wallet {
//     constructor() {
//         this.balance = 0;
//     }

//     deposit(amount) {
//         this.balance += amount;
//     }

//     withdraw(amount) {
//         this.balance -= amount;
//     }
// }


// const wallet = new Wallet();
// wallet.deposit(300);
// wallet.withdraw(50);
// console.log(wallet.balance); // 250

// we don't want to expose balance property to outside, we want that private,
// with the only way to acces sit via the deposit and withdraw methods

// one way to make it private (syntax only) is with underscore _
// however, we can still access the _balance, it just lets developers know it's private
// various ways to access the _balance properly, we could create a function like:

class Wallet {
    constructor() {
        this._balance = 0;
        this._transactions = [];
    }

    deposit(amount) {
        this._processDeposit(amount);
        this._balance += amount;
    }

    withdraw(amount) {
        if (amount > this._balance) {
            console.log('not enough dosh');
            return;
        } else {
            this._processWithdraw(amount);
            this._balance -= amount;
        }
    }

    // a private method
    _processDeposit(amount) {
        console.log(`Depositing ${amount}`);

        this._transactions.push({
            type: 'deposit',
            amount,
        })
    }

        // a private method
    _processWithdraw(amount) {
        console.log(`withdrawing ${amount}`);

        this._transactions.push({
            type: 'withdraw',
            amount,
        })
    }

    // various ways to access the _balance properly, we could create a function like:
    getBalance() {
        return this._balance;
    }

    // we could use a getter
    get balance() {
        return this._balance;
    }

    get transactions() {
        return this._transactions;
    }

}


const wallet = new Wallet();
wallet.deposit(300);
wallet.withdraw(50);
console.log(wallet.getBalance());
console.log(wallet.balance);
console.log(wallet.transactions);
