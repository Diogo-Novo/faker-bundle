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
export function generate(path, options = {}) {
  const faker = getFaker();
  
  if (!path || typeof path !== 'string') {
    throw new Error('Path must be a non-empty string');
  }

  const parts = path.split('.');
  
  // Navigate through the faker object to find the method
  let target = faker;
  for (let i = 0; i < parts.length; i++) {
    if (target[parts[i]] === undefined) {
      throw new Error(`Invalid path: "${path}". Could not find "${parts[i]}"`);
    }
    target = target[parts[i]];
  }

  // Check if the final target is a function
  if (typeof target !== 'function') {
    throw new Error(`Path "${path}" does not point to a function`);
  }

  // Call the function with options
  try {
    return target(options);
  } catch (error) {
    throw new Error(`Error calling ${path}: ${error.message}`);
  }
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