import { getFaker } from "../locale/manager.js";

export function mobile() {
  const faker = getFaker();
  return faker.phone.number();
}

export function landline() {
  const faker = getFaker();
  return faker.phone.number();
}
