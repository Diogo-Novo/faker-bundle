import { getFaker } from "../locale/manager.js";

export function sentence() {
  const faker = getFaker();
  return faker.lorem.sentence();
}

export function paragraph() {
  const faker = getFaker();
  return faker.lorem.paragraph();
}
