import { DioAccount } from "./DioAccount";

export class CompanyAccount extends DioAccount {

    constructor(name: string, accountNumber: number) {
        super(name, accountNumber);
    }

    getLoan = (loanAmount: number): void => {
        if (this.validateStatus()) {
            this.deposit(loanAmount)
            console.log(`Você pegou um empréstimo de R$ ${loanAmount}, seu saldo atual é de R$ ${this.getBalance()}`);
        }
    }
}