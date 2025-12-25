import { getFaker } from "../locale/manager.js";

export function get(options = {}) {
  const faker = getFaker();

  const gender = options.gender || undefined;

  const first = faker.person.firstName(gender);
  const last = faker.person.lastName(gender);
  const middle = options.withMiddleName ? faker.person.middleName(gender) : "";

  return {
    first,
    middle,
    last,
    full: [first, middle, last].filter(Boolean).join(" ")
  };
}
