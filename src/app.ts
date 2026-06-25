import { CompanyAccount } from "./class/CompanyAccount";
import { OtherAccount } from "./class/OtheAccount";
import { PeopleAccount } from "./class/PeopleAcount";

const peopleAccount = new PeopleAccount(1, "Mecias", 10);
peopleAccount.deposit(200);
peopleAccount.withdraw(150);
// peopleAccount.withdraw(60);

const companyAccount = new CompanyAccount("Dio", 20);
companyAccount.getLoan(1000);
// console.log(companyAccount.withdraw(500));

const otherAccount = new OtherAccount("José", 30);
otherAccount.deposit(200);


