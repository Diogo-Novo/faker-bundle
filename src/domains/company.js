import { getFaker } from "../locale/manager.js";

export function name() {
  const faker = getFaker();
  return faker.company.name();
}

export function catchPhrase() {
  const faker = getFaker();
  return faker.company.catchPhrase();
}
