# Sistema Bancário em TypeScript

Este projeto simula um sistema bancário simples utilizando conceitos de Programação Orientada a Objetos (POO) em TypeScript.

## Funcionalidades

O sistema possui três tipos de contas:

- **PeopleAccount** - Conta para pessoa física.
- **CompanyAccount** - Conta empresarial com opção de empréstimo.
- **OtherAccount** - Conta especial que recebe um bônus de R$ 10 em cada depósito.

## Estrutura do Projeto

```text
src/
│
├── class/
│   ├── DioAccount.ts
│   ├── PeopleAccount.ts
│   ├── CompanyAccount.ts
│   └── OtherAccount.ts
│
└── app.ts
```

## Classes

### DioAccount

Classe abstrata que serve como base para todas as contas.

#### Atributos

| Atributo | Tipo | Descrição |
|-----------|------|------------|
| name | string | Nome do titular |
| accountNumber | number | Número da conta |
| balance | number | Saldo da conta |
| status | boolean | Status da conta |

#### Métodos

##### deposit()

Realiza um depósito na conta.

```typescript
account.deposit(100);
```

##### withdraw()

Realiza um saque caso haja saldo suficiente.

```typescript
account.withdraw(50);
```

##### getBalance()

Retorna o saldo atual.

```typescript
console.log(account.getBalance());
```

---

### PeopleAccount

Representa uma conta de pessoa física.

#### Atributos

| Atributo | Tipo |
|-----------|------|
| doc_id | number |

#### Exemplo

```typescript
const peopleAccount = new PeopleAccount(
    1,
    "Mecias",
    10
);
```

---

### CompanyAccount

Representa uma conta empresarial.

Possui um método adicional para empréstimos.

#### Método getLoan()

Permite solicitar um empréstimo.

```typescript
companyAccount.getLoan(1000);
```

#### Exemplo

```typescript
const companyAccount = new CompanyAccount(
    "Dio",
    20
);

companyAccount.getLoan(1000);
```

---

### OtherAccount

Conta especial que adiciona R$ 10 a cada depósito realizado.

#### Exemplo

```typescript
const otherAccount = new OtherAccount(
    "José",
    30
);

otherAccount.deposit(200);
```

Resultado:

```text
Saldo adicionado: R$ 210
```

---

## Exemplo de Utilização

```typescript
import { CompanyAccount } from "./class/CompanyAccount";
import { OtherAccount } from "./class/OtherAccount";
import { PeopleAccount } from "./class/PeopleAccount";

const peopleAccount = new PeopleAccount(
    1,
    "Mecias",
    10
);

peopleAccount.deposit(200);
peopleAccount.withdraw(150);

const companyAccount = new CompanyAccount(
    "Dio",
    20
);

companyAccount.getLoan(1000);

const otherAccount = new OtherAccount(
    "José",
    30
);

otherAccount.deposit(200);
```

## Conceitos Aplicados

- Programação Orientada a Objetos (POO)
- Herança
- Encapsulamento
- Polimorfismo
- Classes Abstratas
- Modificadores de Acesso
  - private
  - protected
  - public
- TypeScript

## Regras de Negócio

### Saque

O saque só será realizado quando:

- A conta estiver ativa.
- O saldo for maior que o valor solicitado.

### Empréstimo

Disponível apenas para:

- CompanyAccount

### Bônus de Depósito

Disponível apenas para:

- OtherAccount

Todo depósito recebe um acréscimo de R$ 10.

## Autor

Parte do projeto desenvolvido como solução do desafio do curso Construindo Uma App Simples de Banco Com Typescript.