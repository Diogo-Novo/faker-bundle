import { getFaker } from "../locale/manager.js";

export function full_address(options = {}) {
  const faker = getFaker();
  const street = faker.location.streetAddress();
  const city = faker.location.city();
  const county = faker.location.county();
  const postcode = faker.location.zipCode();

  let parts = [];

  switch (options.type) {
    case "street_only":
      parts.push(street);
      break;
    case "postcode_only":
      parts.push(postcode);
      break;
    default:
      parts.push(street, city, county, postcode);
  }

  return {
    street,
    city,
    county,
    postcode,
    full: parts.join(", ")
  };
}
