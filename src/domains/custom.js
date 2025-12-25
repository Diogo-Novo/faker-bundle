import { getFaker } from "../locale/manager.js";

export function full_details(options = {}) {
    const faker = getFaker();
    const results = [];

    const amount = options.amount || 1;

    for (let i = 0; i < amount; i++) {
        const sex = options.sex || faker.person.sex();
        const first = faker.person.firstName(sex);
        const last = faker.person.lastName(sex);
        const middle = options.withMiddleName ? faker.person.middleName(sex) : "";
        const full_name = [first, middle, last].filter(Boolean).join(" ");
        const dob = faker.date.birthdate({ min: 18, max: 80, mode: 'age' });
        const email = faker.internet.email({ firstName: first, lastName: last, allowSpecialCharacters: true });
        const jobTitle = faker.person.jobTitle();

        const street = faker.location.streetAddress();
        const city = faker.location.city();
        const county = faker.location.county();
        const postcode = faker.location.zipCode();

        results.push(
            {
                first,
                last,
                full_name,
                dob,
                email,
                jobTitle,
                sex,
                street, 
                city, 
                county,
                postcode
            });
    }
    return results;
}
