class BankAccount{
    #balance;
    constructor(initialBalance){
        this.balance=initialBalance;
    }
    deposit(amount){
        if(amount>0){
            this.#balance+=amount;
            console.log(`Deposited ${amount}.New Balance ${this.#balance}`);
        }
        else{
            console .log(`Invalid deposit amount`);
        }
        
    }
    withdraw(amount){
        if(amount>0 && amount<=this.#balance){
            this.#balance-=amount;
            console.log(`Withdraw ${amount}. New Balance ${this.balance}`);

        }
        else{
            console.log(`Insufficient funds or Invalid amount.`);

        }

    }
    getBalance(){
        return this.#balance;
    }
}


let savingsAccount = new BankAccount(1000);

savingsAccount.deposit(500);
savingsAccount.withdraw(200);