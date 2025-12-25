import { getFaker } from "../locale/manager.js";

export function email(options = {}) {
    const faker = getFaker();
  return faker.internet.email(options.firstName, options.lastName);
}

export function username() {
    const faker = getFaker();
  return faker.internet.username();
}

export function url() {
    const faker = getFaker();
  
  return faker.internet.url();
}
