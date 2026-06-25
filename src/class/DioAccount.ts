export abstract class DioAccount {
    private readonly name: string;
    private readonly accountNumber: number;
    private balance: number = 0;
    private status: boolean = true;

    constructor(name: string, accountNumber: number) {
        this.name = name;
        this.accountNumber = accountNumber;
    }

    getName = (): string => {
        return this.name;
    }

    
    public deposit (depositAmount: number): void {
        if (this.validateStatus()) {
            this.balance += depositAmount;
            console.log(`Você depositou R${depositAmount}, seu saldo é de R$ ${this.balance}`);
        }
    }

    withdraw = (widhdrawAmount: number): void => {
        if (this.validateStatus() && this.balance > widhdrawAmount) {
            this.balance -= widhdrawAmount;
            console.log(`Você sacou R${widhdrawAmount}, e seu saldo é de R$ ${this.balance}`);
        } else {
            console.log("Saque não realizado, valor do saque maior que o saldo");
        }
    }

    getBalance = (): number => {
        return this.balance;
        // console.log(this.balance);
    }

    protected validateStatus = (): boolean => {
        if(this.status) {
            return this.status;
        }

        throw new Error("Conta inválida");
    }
}