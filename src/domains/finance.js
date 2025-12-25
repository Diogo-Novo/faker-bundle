import { getFaker } from "../locale/manager.js";

export function iban() {
    const faker = getFaker();

  return faker.finance.iban();
}

export function bic() {
    const faker = getFaker();

  return faker.finance.bic();
}

export function accountNumber() {
    const faker = getFaker();

  return faker.finance.accountNumber();
}
