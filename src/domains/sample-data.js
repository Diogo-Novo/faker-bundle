import { getFaker } from "../locale/manager.js";

/**
 * Generic function to call any Faker API method by path
 * @param {string} path - The path to the Faker method (e.g., "person.firstName", "location.city")
 * @param {Object} options - Optional parameters to pass to the Faker method
 * @returns {*} The result from the Faker method
 * 
 * @example
 * generate("person.firstName") // Returns a random first name
 * generate("person.firstName", { sex: "female" }) // Returns a random female first name
 * generate("location.city") // Returns a random city name
 * generate("number.int", { min: 1, max: 100 }) // Returns a random number between 1-100
 */
export function generateCustomers() {
    const faker = getFaker();

    const customers = Array.from({ length: 60 }).map(() => ({
        email: faker.internet.email(),
        name: faker.person.fullName(),
        churn_risk: faker.number.int({ min: 0, max: 100 }),
        lifetime_value: faker.number.float({ min: 20, max: 3000 }),
        last_active_at: faker.date.recent({ days: 120 })
    }));

    return faker.helpers.weightedArrayElement(
        customers.map(c => ({
            weight: c.lifetime_value + 50,
            value: c
        }))
    );

}

export function generateSessions(customerId) {
    const started = faker.date.recent({ days: 60 });

    return {
        customer_id: customerId,
        started_at: started,
        ended_at: faker.date.soon({ days: 1, refDate: started })
    };
}

/**
 * Generic function to generate multiple results from any Faker API method
 * @param {string} path - The path to the Faker method (e.g., "person.firstName", "location.city")
 * @param {number} amount - The number of results to generate
 * @param {Object} options - Optional parameters to pass to the Faker method
 * @returns {Array} An array of results from the Faker method
 * 
 * @example
 * generateMultiple("person.firstName", 5) // Returns array of 5 random first names
 * generateMultiple("person.firstName", 3, { sex: "male" }) // Returns array of 3 male first names
 * generateMultiple("location.city", 10) // Returns array of 10 random cities
 */
export function generateMultiple(path, amount, options = {}) {
    if (!Number.isInteger(amount) || amount < 1) {
        throw new Error('Amount must be a positive integer');
    }

    const results = [];

    for (let i = 0; i < amount; i++) {
        results.push(generate(path, options));
    }

    return results;
}

/**
 * Helper function to list all available Faker paths
 * This can be useful for OutSystems developers to discover available methods
 * @returns {Array<string>} Array of available paths
 */
export function listAvailablePaths() {
    const faker = getFaker();
    const paths = [];

    // Get all modules (person, location, etc.)
    const modules = Object.keys(faker).filter(key =>
        typeof faker[key] === 'object' &&
        faker[key] !== null &&
        key !== 'rawDefinitions' &&
        key !== 'definitions' &&
        key !== 'locales'
    );

    for (const module of modules) {
        // Get all methods in each module
        const methods = Object.keys(faker[module]).filter(key =>
            typeof faker[module][key] === 'function'
        );

        for (const method of methods) {
            paths.push(`${module}.${method}`);
        }
    }

    return paths.sort();
}