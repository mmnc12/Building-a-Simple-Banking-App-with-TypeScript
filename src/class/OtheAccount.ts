import { DioAccount } from "./DioAccount";

export class OtherAccount extends DioAccount {

    constructor(name: string, accountNumber: number) {
        super(name, accountNumber);
    }

    deposit = (depositAmount: number): void => {
        super.deposit(depositAmount + 10);
        console.log(`Seu deposito foi de R$ ${depositAmount}, pela regra cada deposito tem o incremento de R$ 10, logo seu novo saldo é de R$ ${this.getBalance()}`);
    }
}